const defaultSiteImages = {
  heroBg: 'assets/leader_stage_flag.png',
  partyLogo: 'assets/aiyp_handshake_logo.png',
  leaderPhoto: 'assets/leader_gandhi_ramesh_cutout.png',
  cardBg: 'assets/aiyp_handshake_logo.png'
};

const defaultSettings = {
  title: 'ALL INDIA YOUTH PARTY | அகில இந்திய இளைஞர் கட்சி | Official Platform',
  heroText: 'Youth Power for a Progressive, Transparent & United Nation.',
  announcementText: 'Official public platform for youth leadership, open governance, and citizen empowerment.'
};

const imageColumns = {
  heroBg: 'hero_bg_url',
  partyLogo: 'party_logo_url',
  leaderPhoto: 'leader_photo_url',
  cardBg: 'card_bg_url'
};
const pageSize = 25;
let adminUserId = null;
let siteImages = { ...defaultSiteImages };
let savedSiteImages = { ...defaultSiteImages };
let siteSettings = { ...defaultSettings };
let pendingImageFiles = {};
let pendingPreviewUrls = {};
let imageManagerInitialized = false;
let memberPage = 0;
let memberSearch = '';
const signedPhotoCache = new Map();

const loginForm = document.getElementById('loginForm');
const dashboardScreen = document.getElementById('dashboardScreen');
const loginScreen = document.getElementById('loginScreen');
const updateForm = document.getElementById('updateForm');
const toast = document.getElementById('toast');

function showToast(message, isError = false) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.toggle('error', isError);
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 3500);
}

function showError(error, fallback) {
  if (error?.code === '23505') {
    showToast('A record with the same unique value already exists.', true);
    return;
  }
  const detail = error?.message || error?.details || error?.hint;
  showToast(detail ? `${fallback}\n${detail}` : fallback, true);
}

function setFormValues() {
  const siteTitle = document.getElementById('siteTitle');
  const heroText = document.getElementById('heroText');
  const announcementText = document.getElementById('announcementText');
  if (siteTitle) siteTitle.value = siteSettings.title || '';
  if (heroText) heroText.value = siteSettings.heroText || '';
  if (announcementText) announcementText.value = siteSettings.announcementText || '';
  updateImageThumbnails();
}

async function loadSiteSettings() {
  const { data, error } = await window.sb
    .from('site_settings')
    .select('*')
    .eq('id', 1)
    .single();
  if (error) throw error;
  siteSettings = {
    title: data.title || defaultSettings.title,
    heroText: data.hero_text || defaultSettings.heroText,
    announcementText: data.announcement_text || defaultSettings.announcementText
  };
  siteImages = {
    heroBg: data.hero_bg_url || defaultSiteImages.heroBg,
    partyLogo: data.party_logo_url || defaultSiteImages.partyLogo,
    leaderPhoto: data.leader_photo_url || defaultSiteImages.leaderPhoto,
    cardBg: data.card_bg_url || defaultSiteImages.cardBg
  };
  savedSiteImages = { ...siteImages };
  setFormValues();
}

function setThumb(id, url) {
  const thumb = document.getElementById(id);
  if (!thumb) return;
  thumb.replaceChildren();
  if (url) {
    const image = document.createElement('img');
    image.src = url;
    image.alt = '';
    image.crossOrigin = 'anonymous';
    image.style.cssText = 'width:100%;height:100%;object-fit:cover;border-radius:inherit;';
    thumb.appendChild(image);
  }
}

function updateImageThumbnails() {
  setThumb('thumbHeroBg', siteImages.heroBg);
  setThumb('thumbLogo', siteImages.partyLogo);
  setThumb('thumbLeader', siteImages.leaderPhoto);
  setThumb('thumbCardBg', siteImages.cardBg);
  const brandingLogo = document.getElementById('brandingPreviewLogo');
  if (brandingLogo) brandingLogo.src = siteImages.partyLogo || defaultSiteImages.partyLogo;
  const headline = document.getElementById('previewHeadlineText');
  if (headline) headline.textContent = siteSettings.heroText || defaultSettings.heroText;
  const preview = document.querySelector('.preview-hero');
  if (preview) {
    const backgroundUrl = siteImages.heroBg || defaultSiteImages.heroBg;
    preview.style.background = `linear-gradient(120deg, rgba(32, 11, 14, 0.88), rgba(180, 19, 32, 0.72) 42%, rgba(247, 207, 82, 0.42)), url("${backgroundUrl}") center/cover no-repeat`;
  }
}

function compressImage(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const scale = Math.min(1, 2000 / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext('2d');
      if (!context) {
        reject(new Error('Image compression is not supported by this browser.'));
        return;
      }
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const encode = (quality) => canvas.toBlob((blob) => {
        if (!blob) {
          reject(new Error('Could not compress the selected image.'));
        } else if (blob.size > 1572864 && quality > 0.35) {
          encode(quality - 0.1);
        } else if (blob.size > 1572864) {
          reject(new Error('Please choose a smaller image (maximum 1.5 MB after compression).'));
        } else {
          resolve(blob);
        }
      }, 'image/jpeg', quality);
      encode(0.82);
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('The selected file is not a valid image.'));
    };
    image.src = objectUrl;
  });
}

function publicImageUrl(path) {
  const { data } = window.sb.storage.from('site-images').getPublicUrl(path);
  return data.publicUrl;
}

function bucketPathFromUrl(url) {
  const marker = '/storage/v1/object/public/site-images/';
  const position = url.indexOf(marker);
  return position >= 0 ? decodeURIComponent(url.slice(position + marker.length)) : null;
}

function revokePendingPreviewUrl(key) {
  if (pendingPreviewUrls[key]) {
    URL.revokeObjectURL(pendingPreviewUrls[key]);
    delete pendingPreviewUrls[key];
  }
}

function setupImageManager() {
  if (imageManagerInitialized) return;
  imageManagerInitialized = true;
  const inputIds = {
    heroBg: 'uploadHeroBg',
    partyLogo: 'uploadLogo',
    leaderPhoto: 'uploadLeader',
    cardBg: 'uploadCardBg'
  };
  Object.entries(inputIds).forEach(([key, id]) => {
    document.getElementById(id)?.addEventListener('change', (event) => {
      const file = event.target.files?.[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) {
        showToast('Choose a valid image file.', true);
        event.target.value = '';
        return;
      }
      revokePendingPreviewUrl(key);
      pendingImageFiles[key] = file;
      const previewUrl = URL.createObjectURL(file);
      pendingPreviewUrls[key] = previewUrl;
      siteImages[key] = previewUrl;
      updateImageThumbnails();
      showToast('Image selected. Click Save All Image Changes to publish it.');
    });
  });

  document.querySelectorAll('.btn-img-preset').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.getAttribute('data-type');
      const value = button.getAttribute('data-val');
      if (!key || !value || !Object.hasOwn(defaultSiteImages, key)) return;
      revokePendingPreviewUrl(key);
      delete pendingImageFiles[key];
      siteImages[key] = value;
      updateImageThumbnails();
      showToast('Preset selected. Click Save All Image Changes to publish it.');
    });
  });

  document.getElementById('btnSaveAllImages')?.addEventListener('click', saveAllImages);
  document.getElementById('btnResetAllImages')?.addEventListener('click', async () => {
    if (!confirm('Reset all website images to the default AIYP assets?')) return;
    Object.keys(pendingPreviewUrls).forEach(revokePendingPreviewUrl);
    pendingImageFiles = {};
    siteImages = { ...defaultSiteImages };
    await saveAllImages();
  });
}

async function saveAllImages() {
  const oldImages = { ...savedSiteImages };
  const nextImages = { ...siteImages };
  const uploadedPaths = [];
  try {
    for (const [key, file] of Object.entries(pendingImageFiles)) {
      const blob = await compressImage(file);
      const path = `${key}-${Date.now()}-${crypto.randomUUID()}.jpg`;
      const { error } = await window.sb.storage.from('site-images').upload(path, blob, {
        contentType: 'image/jpeg',
        upsert: false
      });
      if (error) throw error;
      uploadedPaths.push(path);
      nextImages[key] = publicImageUrl(path);
    }

    const updatePayload = Object.fromEntries(
      Object.entries(imageColumns).map(([key, column]) => [column, nextImages[key]])
    );
    updatePayload.updated_by = adminUserId;
    updatePayload.updated_at = new Date().toISOString();
    const { error: updateError } = await window.sb
      .from('site_settings')
      .update(updatePayload)
      .eq('id', 1);
    if (updateError) throw updateError;

    siteImages = nextImages;
    savedSiteImages = { ...nextImages };
    Object.keys(pendingPreviewUrls).forEach(revokePendingPreviewUrl);
    pendingImageFiles = {};
    updateImageThumbnails();
    const obsoletePaths = Object.entries(oldImages)
      .filter(([key, url]) => url !== nextImages[key])
      .map(([, url]) => bucketPathFromUrl(url))
      .filter(Boolean);
    if (obsoletePaths.length) {
      const { error: deleteError } = await window.sb.storage.from('site-images').remove(obsoletePaths);
      if (deleteError) {
        showToast('Images were updated, but an old upload could not be removed.', true);
        return;
      }
    }
    showToast('Site images updated successfully.');
  } catch (error) {
    if (uploadedPaths.length) {
      const { error: cleanupError } = await window.sb.storage.from('site-images').remove(uploadedPaths);
      if (cleanupError) showToast('The save failed and a temporary uploaded image needs manual cleanup.', true);
    }
    showError(error, error.message || 'Could not save the selected images.');
  }
}

function setupAdminTabs() {
  document.querySelectorAll('.admin-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab').forEach((item) => item.classList.remove('active'));
      tab.classList.add('active');
      ['imagesSection', 'brandingSection', 'membersSection'].forEach((id) => {
        document.getElementById(id)?.classList.add('hidden');
      });
      const target = tab.getAttribute('data-target');
      document.getElementById(target)?.classList.remove('hidden');
      if (target === 'membersSection') loadMembers();
    });
  });
}

function addMemberCell(row, value, strong = false) {
  const cell = document.createElement('td');
  const content = strong ? document.createElement('strong') : document.createElement('span');
  content.textContent = value || '-';
  cell.appendChild(content);
  row.appendChild(cell);
}

function createPager() {
  let pager = document.getElementById('memberPager');
  if (!pager) {
    pager = document.createElement('div');
    pager.id = 'memberPager';
    pager.style.cssText = 'display:flex;justify-content:center;align-items:center;gap:12px;padding:16px;';
    document.querySelector('.members-table-container')?.insertAdjacentElement('afterend', pager);
  }
  return pager;
}

async function getSignedMemberPhoto(path) {
  const cached = signedPhotoCache.get(path);
  if (cached && cached.expiresAt > Date.now()) return cached.url;
  const { data, error } = await window.sb.storage
    .from('member-photos')
    .createSignedUrl(path, 3600);
  if (error) throw error;
  signedPhotoCache.set(path, { url: data.signedUrl, expiresAt: Date.now() + 3500 * 1000 });
  return data.signedUrl;
}

async function loadMembers() {
  const tbody = document.getElementById('membersTableBody');
  const emptyMsg = document.getElementById('emptyMembersMsg');
  if (!tbody) return;
  tbody.replaceChildren();
  const from = memberPage * pageSize;
  const to = from + pageSize - 1;
  let request = window.sb.from('members').select('*', { count: 'exact' });
  if (memberSearch) {
    const term = memberSearch.replace(/[^\p{L}\p{N} @.+_-]/gu, '');
    if (term) {
      const pattern = `%${term}%`;
      request = request.or([
        `name.ilike.${pattern}`,
        `member_id.ilike.${pattern}`,
        `district.ilike.${pattern}`,
        `phone.ilike.${pattern}`,
        `email.ilike.${pattern}`
      ].join(','));
    }
  }
  const { data, error, count } = await request
    .order('created_at', { ascending: false })
    .range(from, to);
  if (error) {
    showError(error, 'Could not load member records.');
    return;
  }
  document.getElementById('memberCountBadge').textContent = String(count || 0);
  if (!data?.length) {
    emptyMsg?.classList.remove('hidden');
  } else {
    emptyMsg?.classList.add('hidden');
  }

  for (const member of data || []) {
    const row = document.createElement('tr');
    const photoCell = document.createElement('td');
    if (member.photo_path) {
      try {
        const img = document.createElement('img');
        img.src = await getSignedMemberPhoto(member.photo_path);
        img.alt = 'Member photo';
        img.crossOrigin = 'anonymous';
        img.className = 'member-table-thumb';
        photoCell.appendChild(img);
      } catch (signedError) {
        showError(signedError, 'Could not load a member photo.');
      }
    }
    if (!photoCell.childElementCount) {
      const placeholder = document.createElement('div');
      placeholder.className = 'member-table-thumb';
      placeholder.textContent = 'AIYP';
      photoCell.appendChild(placeholder);
    }
    row.appendChild(photoCell);
    addMemberCell(row, member.member_id);
    addMemberCell(row, member.name, true);
    addMemberCell(row, `${member.district || '-'}${member.constituency ? ` / ${member.constituency}` : ''}`);
    addMemberCell(row, member.phone);
    addMemberCell(row, member.blood_group);
    const actions = document.createElement('td');
    const viewButton = document.createElement('button');
    viewButton.type = 'button';
    viewButton.className = 'tbl-action-btn';
    viewButton.textContent = '🪪 View Card';
    viewButton.addEventListener('click', () => openAdminCardModal(member));
    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'tbl-delete-btn';
    deleteButton.textContent = '🗑️';
    deleteButton.setAttribute('aria-label', `Delete ${member.name}`);
    deleteButton.addEventListener('click', () => deleteMember(member));
    actions.append(viewButton, deleteButton);
    row.appendChild(actions);
    tbody.appendChild(row);
  }

  const pager = createPager();
  pager.replaceChildren();
  const previous = document.createElement('button');
  previous.type = 'button';
  previous.textContent = 'Previous';
  previous.disabled = memberPage === 0;
  previous.onclick = () => {
    memberPage -= 1;
    loadMembers();
  };
  const status = document.createElement('span');
  status.textContent = `Page ${memberPage + 1} of ${Math.max(1, Math.ceil((count || 0) / pageSize))}`;
  const next = document.createElement('button');
  next.type = 'button';
  next.textContent = 'Next';
  next.disabled = from + pageSize >= (count || 0);
  next.onclick = () => {
    memberPage += 1;
    loadMembers();
  };
  pager.append(previous, status, next);
}

function escapeCsvCell(value) {
  let text = String(value ?? '');
  if (/^[=+\-@\t\r]/.test(text)) {
    text = `'${text}`;
  }
  return `"${text.replace(/"/g, '""')}"`;
}

async function exportMembersCsv() {
  if (!window.sb) {
    showToast('Supabase is not configured.', true);
    return;
  }
  let request = window.sb.from('members').select('*').order('created_at', { ascending: false });
  if (memberSearch) {
    const term = memberSearch.replace(/[^\p{L}\p{N} @.+_-]/gu, '');
    if (term) {
      const pattern = `%${term}%`;
      request = request.or([
        `name.ilike.${pattern}`,
        `member_id.ilike.${pattern}`,
        `district.ilike.${pattern}`,
        `phone.ilike.${pattern}`,
        `email.ilike.${pattern}`
      ].join(','));
    }
  }
  const { data, error } = await request;
  if (error) {
    showError(error, 'Could not export member records.');
    return;
  }
  const headers = ['Member ID', 'Name', 'Email', 'Phone', 'State', 'District', 'Constituency', 'Blood Group', 'Address', 'Issue Date'];
  const rows = (data || []).map((m) => [
    m.member_id,
    m.name,
    m.email,
    m.phone,
    m.state,
    m.district,
    m.constituency,
    m.blood_group,
    m.address,
    m.issue_date
  ].map(escapeCsvCell).join(','));
  const csv = '\uFEFF' + [headers.map(escapeCsvCell).join(','), ...rows].join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `AIYP_Members_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(`Exported ${rows.length} member record(s).`);
}

function setupMemberSearch() {
  const search = document.getElementById('memberSearchInput');
  let timer;
  search?.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      memberSearch = search.value.trim();
      memberPage = 0;
      loadMembers();
    }, 300);
  });
  document.getElementById('exportMembersCsvBtn')?.addEventListener('click', exportMembersCsv);
}

async function deleteMember(member) {
  if (!confirm(`Delete member ${member.name} (${member.member_id})? This also removes their stored photo.`)) return;
  try {
    const { error } = await window.sb.from('members').delete().eq('id', member.id);
    if (error) throw error;
    if (member.photo_path) {
      const { error: photoError } = await window.sb.storage
        .from('member-photos')
        .remove([member.photo_path]);
      if (photoError) {
        showToast('Member deleted, but their stored photo could not be removed.', true);
        await loadMembers();
        return;
      }
    }
    showToast('Member and photo deleted.');
    await loadMembers();
  } catch (error) {
    showError(error, 'Could not delete the member and photo.');
  }
}

function addDetail(container, label, value) {
  const line = document.createElement('p');
  const title = document.createElement('strong');
  title.textContent = `${label}: `;
  line.append(title, document.createTextNode(value || '-'));
  container.appendChild(line);
}

async function openAdminCardModal(member) {
  const modal = document.getElementById('adminCardModal');
  const holder = document.getElementById('modalCardHolder');
  if (!modal || !holder) return;
  holder.replaceChildren();
  const card = document.createElement('article');
  card.className = 'admin-id-preview';

  const banner = document.createElement('div');
  banner.className = 'admin-id-preview-banner';
  const emblem = document.createElement('img');
  emblem.src = siteImages.partyLogo || defaultSiteImages.partyLogo;
  emblem.alt = 'AIYP Emblem';
  const titleWrap = document.createElement('div');
  const partyTitle = document.createElement('strong');
  partyTitle.textContent = 'ALL INDIA YOUTH PARTY (AIYP)';
  const slogan = document.createElement('small');
  slogan.textContent = 'OFFICIAL MEMBERSHIP IDENTITY CARD';
  titleWrap.append(partyTitle, slogan);
  banner.append(emblem, titleWrap);

  const body = document.createElement('div');
  body.className = 'admin-id-preview-body';

  let photoAdded = false;
  if (member.photo_path) {
    try {
      const photo = document.createElement('img');
      photo.src = await getSignedMemberPhoto(member.photo_path);
      photo.alt = 'Member photo';
      photo.crossOrigin = 'anonymous';
      photo.className = 'admin-id-preview-photo';
      body.appendChild(photo);
      photoAdded = true;
    } catch (error) {
      showError(error, 'Could not load the member photo.');
    }
  }
  if (!photoAdded) {
    const fallback = document.createElement('div');
    fallback.className = 'admin-id-preview-photo';
    fallback.textContent = 'AIYP';
    body.appendChild(fallback);
  }

  const details = document.createElement('div');
  details.className = 'admin-id-preview-details';
  const heading = document.createElement('h3');
  heading.textContent = member.name || 'Member';
  details.appendChild(heading);
  addDetail(details, 'Member ID', member.member_id);
  addDetail(details, 'Email', member.email);
  addDetail(details, 'Phone', member.phone);
  addDetail(details, 'State / District', `${member.state || '-'} / ${member.district || '-'}`);
  addDetail(details, 'Constituency', member.constituency);
  addDetail(details, 'Blood group', member.blood_group);
  addDetail(details, 'Address', member.address);
  addDetail(details, 'Issued', member.issue_date);
  body.appendChild(details);
  card.append(banner, body);
  holder.appendChild(card);
  modal.classList.remove('hidden');
}

function setDashboardVisible(visible) {
  loginScreen?.classList.toggle('hidden', visible);
  dashboardScreen?.classList.toggle('hidden', !visible);
  document.getElementById('adminLogoutBtn')?.classList.toggle('hidden', !visible);
}

async function enterAdminDashboard(userId) {
  adminUserId = userId;
  await loadSiteSettings();
  setDashboardVisible(true);
  setupImageManager();
  await loadMembers();
}

async function verifyAdminSession(session) {
  if (!session?.user?.id) return false;
  const { data, error } = await window.sb
    .from('admin_users')
    .select('user_id')
    .eq('user_id', session.user.id)
    .maybeSingle();
  if (error) {
    throw new Error(
      `Admin authorization query failed: ${error.message || error.code || 'Unknown database error'}`
    );
  }
  if (!data) return false;
  await enterAdminDashboard(session.user.id);
  return true;
}

loginForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!window.sb) {
    showToast('Configure the Supabase project URL and anon key in supabase-config.js first.', true);
    return;
  }
  const email = document.getElementById('adminEmail').value.trim();
  const password = document.getElementById('adminPassword').value;
  const { data, error } = await window.sb.auth.signInWithPassword({ email, password });
  if (error) {
    showError(error, 'Admin sign-in failed. Check your email and password.');
    return;
  }
  try {
    const authorized = await verifyAdminSession(data.session);
    if (!authorized) {
      const { error: signOutError } = await window.sb.auth.signOut();
      if (signOutError) showError(signOutError, 'Could not clear the unauthorized sign-in session.');
    showToast('Not authorized: run supabase/admin-setup.sql in Supabase SQL Editor, then sign in again.', true);
    }
  } catch (authError) {
    const { error: signOutError } = await window.sb.auth.signOut();
    if (signOutError) showError(signOutError, 'Could not clear the unverified admin session.');
    showError(authError, 'Could not verify admin authorization.');
  }
});

document.getElementById('adminLogoutBtn')?.addEventListener('click', async () => {
  if (!window.sb) {
    showToast('Supabase is not configured.', true);
    return;
  }
  const { error } = await window.sb.auth.signOut();
  if (error) {
    showError(error, 'Could not sign out. Please try again.');
    return;
  }
  adminUserId = null;
  setDashboardVisible(false);
  showToast('Logged out of Admin Portal');
});

updateForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!window.sb) {
    showToast('Supabase is not configured.', true);
    return;
  }
  const updated = {
    title: document.getElementById('siteTitle').value.trim(),
    hero_text: document.getElementById('heroText').value.trim(),
    announcement_text: document.getElementById('announcementText').value.trim(),
    updated_by: adminUserId,
    updated_at: new Date().toISOString()
  };
  const { error } = await window.sb.from('site_settings').update(updated).eq('id', 1);
  if (error) {
    showError(error, 'Could not save site settings.');
    return;
  }
  siteSettings = {
    title: updated.title,
    heroText: updated.hero_text,
    announcementText: updated.announcement_text
  };
  updateImageThumbnails();
  showToast('Site settings updated successfully.');
});

document.getElementById('closeCardModal')?.addEventListener('click', () => {
  document.getElementById('adminCardModal')?.classList.add('hidden');
});
document.getElementById('adminCardModal')?.addEventListener('click', (event) => {
  if (event.target === event.currentTarget) event.currentTarget.classList.add('hidden');
});

document.addEventListener('DOMContentLoaded', async () => {
  setupAdminTabs();
  setupMemberSearch();
  document.getElementById('heroText')?.addEventListener('input', (event) => {
    siteSettings.heroText = event.target.value;
    updateImageThumbnails();
  });
  if (!window.sb) {
    showToast('Configure the Supabase project URL and anon key in supabase-config.js first.', true);
    return;
  }
  const { data, error } = await window.sb.auth.getSession();
  if (error) {
    showError(error, 'Could not check the current sign-in session.');
    return;
  }
  if (data.session) {
    try {
      const authorized = await verifyAdminSession(data.session);
      if (!authorized) {
        const { error: signOutError } = await window.sb.auth.signOut();
        if (signOutError) showError(signOutError, 'Could not clear the unauthorized sign-in session.');
        showToast('Not authorized: run supabase/admin-setup.sql in Supabase SQL Editor, then sign in again.', true);
      }
    } catch (authError) {
      const { error: signOutError } = await window.sb.auth.signOut();
      if (signOutError) showError(signOutError, 'Could not clear the unverified admin session.');
      showError(authError, 'Could not verify admin authorization.');
    }
  }
});

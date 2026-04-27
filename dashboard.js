// ============ SIDEBAR MENU (Responsive) ============
const menuBtn = document.getElementById('menuBtn');
const sidebar = document.querySelector('.sidebar');
const overlay = document.querySelector('.overlay');

function openSidebar() {
  sidebar.classList.add('active');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden'; // Prevent background scroll
}
function closeSidebar() {
  sidebar.classList.remove('active');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

if (menuBtn) menuBtn.addEventListener('click', openSidebar);
if (overlay) overlay.addEventListener('click', closeSidebar);
// ESC key closes sidebar if open
document.addEventListener('keydown', e => {
  if (sidebar.classList.contains('active') && e.key === 'Escape') closeSidebar();
});

// ============ PROFILE IMAGE UPLOAD & REMOVE ============
const profileImg = document.getElementById('profileImg');
const uploadImg = document.getElementById('uploadImg');
const avatarPlaceholder = document.querySelector('.avatar-placeholder');
const deleteBtn = document.getElementById('deleteImg');
const modal = document.getElementById('confirmModal');
const cancelRemove = document.getElementById('cancelRemove');
const confirmRemove = document.getElementById('confirmRemove');

// Show uploaded image preview
if (uploadImg) {
  uploadImg.addEventListener('change', function() {
    if (uploadImg.files && uploadImg.files[0]) {
      const reader = new FileReader();
      reader.onload = function(e) {
        profileImg.src = e.target.result;
        profileImg.style.display = 'block';
        if (avatarPlaceholder) avatarPlaceholder.style.display = 'none';
      };
      reader.readAsDataURL(uploadImg.files[0]);
    }
  });
}

// Remove (reset) profile image with confirmation modal
if (deleteBtn && modal && profileImg && avatarPlaceholder) {
  deleteBtn.addEventListener('click', function() {
    modal.classList.remove('hidden');
    overlay.classList.add('active');
    // Trap focus in modal for accessibility
    setTimeout(() => cancelRemove.focus(), 1);
  });

  // Cancel button hides modal
  if (cancelRemove) cancelRemove.addEventListener('click', () => {
    modal.classList.add('hidden');
    overlay.classList.remove('active');
  });

  // Confirm removal resets image/placeholder
  if (confirmRemove) confirmRemove.addEventListener('click', () => {
    profileImg.src = "https://via.placeholder.com/120";
    profileImg.style.display = 'none'; // Hide image
    avatarPlaceholder.style.display = 'flex';
    // Reset file input value for re-upload
    if (uploadImg) uploadImg.value = "";
    modal.classList.add('hidden');
    overlay.classList.remove('active');
  });

  // Modal ESC close
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('hidden') && e.key === 'Escape') {
      modal.classList.add('hidden');
      overlay.classList.remove('active');
    }
  });
}

// Hide actual placeholder if img has a src (page load)
if (profileImg && avatarPlaceholder) {
  if (profileImg.src && !profileImg.src.endsWith('placeholder.com/120')) {
    profileImg.style.display = 'block';
    avatarPlaceholder.style.display = 'none';
  } else {
    profileImg.style.display = 'none';
    avatarPlaceholder.style.display = 'flex';
  }
}

// Fix for clicking outside modal closes it (optionally)
if (modal && overlay) {
  overlay.addEventListener('click', () => {
    if (!modal.classList.contains('hidden')) {
      modal.classList.add('hidden');
      overlay.classList.remove('active');
    }
    // Also closes sidebar if open
    closeSidebar();
  });
}

// ============ LOGOUT BUTTON (Optional confirmation) ===========
const logoutBtn = document.querySelector('.logout');
if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    // Optionally, add actual logout logic here
    if (confirm("Are you sure you want to logout?")) {
      window.location.href = "login.html"; // Or your logout route
    }
  });
}
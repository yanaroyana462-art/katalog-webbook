// Konfigurasi Kredensial Supabase
const SUPABASE_URL = 'https://klumtyeooujhonbrhnzv.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_GFJBw5j2h8_AdR_ge2ci-Q_WtiBCFtb';
const SUPABASE_STORAGE_BUCKET = 'books'; // Nama Supabase Storage Bucket (Public)
const ADMIN_WHATSAPP_NUMBER = '6285794506290'; // Sesuaikan dengan nomor WhatsApp Admin (awali dengan 62)
const ADMIN_EMAIL = 'yanaroyana462@gmail.com';

function portalEngine() {
  return {
    currentView: 'catalog', // 'catalog' | 'upload' | 'config'
    isSavingSiteConfig: false,
    siteConfig: {
      siteName: 'Pustaka WebBook',
      siteTagline: 'Portal Buku Interaktif & Digital',
      adminWhatsapp: ADMIN_WHATSAPP_NUMBER,
      adminEmail: ADMIN_EMAIL,
      logoUrl: 'https://cdn.phototourl.com/member/2026-10-24-08317015-b1ce-440f-8038-f9ca50465f76.png',
      faviconUrl: '',
      primaryColor: '#4f46e5',
      secondaryColor: '#7c3aed',
      accentColor: '#f59e0b',
      donateEnabled: true,
      donateProvider: 'DANA',
      donateName: 'Yana Royana',
      donateNumber: '085794506290',
      donateQrisUrl: '',
      footerText: 'Portal Buku Interaktif & Digital'
    },
    isGrantModalOpen: false,
    authorStatus: null, // null = memuat | 'none' | 'pending' | 'approved' | 'rejected'
    authorNote: '',
    authorApplyForm: { fullName: '', whatsapp: '', bio: '', sampleUrl: '', plan: '', agree: false },
    isSubmittingApplication: false,
    isReviewModalOpen: false,
    isUsersModalOpen: false,
usersLoading: false,
usersList: [],
usersSearch: '',
usersRoleFilter: 'Semua',
    reviewLoading: false,
    reviewApplications: [],
    reviewNotes: {},
    isGranting: false,
    grantEmail: '',
    grantBookId: '',
    grantResult: '',
    
    // Auth State
    currentUser: null,
    authMode: 'login', // 'login' | 'register'
    authEmail: '',
    authPassword: '',
    authLoading: false,
    authError: '',
      authSuccess: '',
    authName: '',
    authWhatsapp: '',
    newPassword: '',
    newPassword2: '',
    isRecoveryModalOpen: false,
    isSavingNewPassword: false,
    darkMode: false,
    supabaseClient: null,
    isSaving: false,
    isLoadingChapters: false,
    isTocDrawerOpen: false,
    activeBook: null,
    readerTab: 'overview', // 'overview' | 'text' | 'document' | 'external'
    isEmbedFullscreen: false,
    activeBookSignedUrl: '',
    isFloatingBookNavOpen: false,
    floatingBookSearch: '',
    isDownloadingPdf: false,
    isLoadingDocument: false,
    currentChapterIndex: 0,
    isSpeaking: false,
    ttsSessionId: 0,
    synth: window.speechSynthesis,
    readerFontSize: 16,

    // Toast Notifikasi
    toast: { show: false, message: '', type: 'info', timeout: null },
    showToast(message, type = 'info') {
      this.toast.message = message;
      this.toast.type = type;
      this.toast.show = true;
      clearTimeout(this.toast.timeout);
      this.toast.timeout = setTimeout(() => { this.toast.show = false; }, 3500);
    },

    // State Modal Edit Profil Saya
    isProfileModalOpen: false,
        // State Dasbor Penulis
    isDashboardOpen: false,
    dashboardLoading: false,
    dashboardError: '',
    dashboardData: null,
    isUpdatingProfile: false,
    profileForm: {
      author: '',
      authorBio: '',
      authorPhoto: '',
      authorPhotoFile: null,
      authorLinks: { instagram: '', x: '', facebook: '', tiktok: '', linkedin: '', whatsapp: '', website: '' }
    },

    get book() {
      return this.activeBook;
    },

    get isApprovedAuthor() {
      return this.isAdmin || this.authorStatus === 'approved';
    },

    get pendingApplicationsCount() {
      return this.reviewApplications.filter(a => a.status === 'pending').length;
    },

    get isAdmin() {
      return this.currentUser?.email?.toLowerCase() === ADMIN_EMAIL;
    },

    // State Modal Checkout Pembayaran
    adminWaNumber: ADMIN_WHATSAPP_NUMBER,
    isPaymentModalOpen: false,
    checkoutBook: null,
    pendingPurchaseBook: null,
    selectedPaymentMethod: 'qris',
    isProcessingPayment: false,
    paymentMethods: [
      { id: 'qris', name: 'QRIS / E-Wallet', desc: 'Dana, GoPay, OVO, ShopeePay - petunjuk dikirim admin lewat WhatsApp', badge: 'Manual' },
      { id: 'transfer', name: 'Transfer Bank', desc: 'Nomor rekening dikirim admin lewat WhatsApp', badge: 'Manual' }
    ],
    purchasedBookIds: [],
    // State Halaman Informasi & Kebijakan (footer)
    isLegalModalOpen: false,
    legalPage: 'about', // 'about' | 'privacy' | 'terms' | 'copyright'
    adminEmail: ADMIN_EMAIL,
    legalTabs: { about: 'Tentang', privacy: 'Privasi', terms: 'Syarat', copyright: 'Hak Cipta' },
    legalTitles: {
      about: 'Tentang & Cara Kerja',
      privacy: 'Kebijakan Privasi',
      terms: 'Syarat & Ketentuan',
      copyright: 'Kebijakan Hak Cipta'
    },
    // State Modal Donasi
    isDonateModalOpen: false,
    donateAmount: 0,
    isDonateAccountCopied: false,
    donateAccount: {
      provider: 'DANA',
      name: 'Yana Royana',
      number: '085794506290'
    },
    donatePresets: [10000, 25000, 50000, 100000],
    // State Modal Bagikan Buku
    isShareModalOpen: false,
    shareBookData: null,
    isLinkCopied: false,
    isCopywritingCopied: false,
    shareCopywriting: '',
    get isNativeShareSupported() {
      return typeof navigator !== 'undefined' && Boolean(navigator.share);
    },

    // State Modal Edit Buku
    isEditModalOpen: false,
    isUpdatingBook: false,
    editForm: {
      originalBook: null,
      category: '',
      contentType: 'Buku',
      id: '',
      title: '',
      author: '',
      authorBio: '',
      authorPhoto: '',
      authorPhotoFile: null,
      blurb: '',
      authorLinks: {
        instagram: '',
        x: '',
        facebook: '',
        tiktok: '',
        linkedin: '',
        whatsapp: '',
        website: ''
      },
      price: 0,
      external_link: '',
      publisher: '',
      publicationYear: '',
      isbn: '',
      sourceUrl: '',
      rightsType: '',
      rightsAccepted: false
    },

    // State Filter
    scopeFilter: 'all', // 'all' | 'my-books' | 'reading' | 'purchased'
    readingBookIds: [],
    readingHistoryLoading: false,
    searchQuery: '',
    selectedCategory: 'Semua',
    selectedContentType: 'Semua',
    contentTypeOptions: ['Semua', 'Buku', 'Cerpen'],
    selectedAccess: 'Semua',
    selectedAuthor: 'Semua Penulis',
    accessOptions: ['Semua', 'Gratis', 'Semi Berbayar', 'Berbayar'],
    sortBy: 'newest',
    currentPage: 1,
    perPage: 12,
    

    // State Modal Media Sosial Penulis
    isAuthorSocialModalOpen: false,
    socialModalTarget: 'upload', // 'upload' | 'edit'
    socialModalForm: {
      instagram: '',
      x: '',
      facebook: '',
      tiktok: '',
      linkedin: '',
      whatsapp: '',
      website: ''
    },

    // Daftar Kategori Dinamis
   categories: ['Semua', 'Teknologi & AI', 'Komputer', 'Edukasi & Parenting', 'Bisnis & SOP', 'Agama & Pemikiran', 'Pengembangan Diri & Komunikasi', 'Fiksi & Sastra', 'Kesehatan & Gaya Hidup', 'Sejarah', 'Politik', 'Ekonomi'],

    init() {
      this.loadSiteConfig();
      this.applySiteConfig();
      ['searchQuery', 'selectedCategory', 'selectedContentType', 'selectedAccess', 'selectedAuthor', 'scopeFilter', 'sortBy']
        .forEach(key => this.$watch(key, () => { this.currentPage = 1; }));
      // Setelah login, lanjutkan pembelian yang tertunda
      this.$watch('currentUser', (user) => {
        if (user && this.pendingPurchaseBook) this.resumePendingPurchase();
      });
      if (new URLSearchParams(window.location.search).get('aksi') === 'unggah') this.currentView = 'upload';
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        this.darkMode = true;
        document.documentElement.classList.add('dark');
      } else {
        this.darkMode = false;
        document.documentElement.classList.remove('dark');
      }

      const savedSize = localStorage.getItem('readerFontSize');
      if (savedSize) {
        this.readerFontSize = parseInt(savedSize, 10) || 16;
      }

      const savedPurchases = null; localStorage.removeItem('purchasedBookIds');
      if (savedPurchases) {
        try {
          this.purchasedBookIds = JSON.parse(savedPurchases);
        } catch (e) {
          this.purchasedBookIds = [];
        }
      }

      // Inisialisasi Supabase
      if (window.supabase && SUPABASE_URL !== 'https://YOUR_PROJECT_ID.supabase.co') {
        this.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        this.fetchSiteConfig();
        
        // Cek Sesi Pengguna Aktif
        this.supabaseClient.auth.getSession().then(({ data: { session } }) => {
          this.currentUser = session?.user || null;
          if (this.currentUser) {
            this.fetchUserPurchases();
            this.fetchReadingHistory();
            this.fetchAuthorStatus();
            this.loadAuthorProfile();
          }
        });

               this.supabaseClient.auth.onAuthStateChange((event, session) => {
          this.currentUser = session?.user || null;
          // Pengguna datang dari tautan "lupa password" di email
          if (event === 'PASSWORD_RECOVERY') this.isRecoveryModalOpen = true;
          if (this.currentUser) {
            this.fetchUserPurchases();
            this.fetchReadingHistory();
            this.fetchAuthorStatus();
            // Muat profil hanya saat akun berganti, bukan tiap tab aktif kembali
            if (this._profileUserId !== this.currentUser.id) {
              this._profileUserId = this.currentUser.id;
              this.loadAuthorProfile();
            }
          } else {
            this._profileUserId = null;
            this.readingBookIds = [];
          }
        });

        this.fetchBooks();
      }
    },

    loadSiteConfig() {
      try {
        const saved = JSON.parse(localStorage.getItem('siteConfig') || 'null');
        if (saved && typeof saved === 'object') {
          this.siteConfig = { ...this.siteConfig, ...saved };
        }
      } catch (error) {
        console.warn('Konfigurasi situs lokal tidak valid:', error);
      }
      this.adminWaNumber = this.siteConfig.adminWhatsapp;
      this.adminEmail = this.siteConfig.adminEmail;
      this.donateAccount = {
        provider: this.siteConfig.donateProvider,
        name: this.siteConfig.donateName,
        number: this.siteConfig.donateNumber
      };
    },

    applySiteConfig() {
      document.documentElement.style.setProperty('--site-primary', this.siteConfig.primaryColor);
      document.documentElement.style.setProperty('--site-secondary', this.siteConfig.secondaryColor);
      document.documentElement.style.setProperty('--site-accent', this.siteConfig.accentColor);
      document.title = this.siteConfig.siteName;
      if (this.siteConfig.faviconUrl) {
        let icon = document.querySelector('link[rel="icon"]');
        if (!icon) {
          icon = document.createElement('link');
          icon.rel = 'icon';
          document.head.appendChild(icon);
        }
        icon.href = this.siteConfig.faviconUrl;
      }
      this.adminWaNumber = this.siteConfig.adminWhatsapp;
      this.adminEmail = this.siteConfig.adminEmail;
      this.donateAccount = {
        provider: this.siteConfig.donateProvider,
        name: this.siteConfig.donateName,
        number: this.siteConfig.donateNumber
      };
    },

    async fetchSiteConfig() {
      if (!this.supabaseClient) return;
      try {
        const { data, error } = await this.supabaseClient
          .from('site_config')
          .select('*')
          .eq('id', 'main')
          .maybeSingle();
        if (error) throw error;
        if (data) {
          const mapping = {
            siteName: data.site_name,
            siteTagline: data.site_tagline,
            adminWhatsapp: data.admin_whatsapp,
            adminEmail: data.admin_email,
            logoUrl: data.logo_url,
            faviconUrl: data.favicon_url,
            primaryColor: data.primary_color,
            secondaryColor: data.secondary_color,
            accentColor: data.accent_color,
            donateEnabled: data.donate_enabled,
            donateProvider: data.donate_provider,
            donateName: data.donate_name,
            donateNumber: data.donate_number,
            donateQrisUrl: data.donate_qris_url,
            footerText: data.footer_text
          };
          Object.keys(mapping).forEach(key => {
            if (mapping[key] !== null && mapping[key] !== undefined) this.siteConfig[key] = mapping[key];
          });
          localStorage.setItem('siteConfig', JSON.stringify(this.siteConfig));
          this.applySiteConfig();
        }
      } catch (error) {
        console.warn('Konfigurasi situs Supabase belum tersedia:', error.message);
      }
    },

    async saveSiteConfig() {
      if (!this.isAdmin) return;
      this.isSavingSiteConfig = true;
      this.siteConfig.adminWhatsapp = String(this.siteConfig.adminWhatsapp).replace(/\D/g, '');
      try {
        localStorage.setItem('siteConfig', JSON.stringify(this.siteConfig));
        this.applySiteConfig();
        if (this.supabaseClient) {
          const payload = {
            id: 'main',
            site_name: this.siteConfig.siteName,
            site_tagline: this.siteConfig.siteTagline,
            admin_whatsapp: this.siteConfig.adminWhatsapp,
            admin_email: this.siteConfig.adminEmail,
            logo_url: this.siteConfig.logoUrl,
            favicon_url: this.siteConfig.faviconUrl,
            primary_color: this.siteConfig.primaryColor,
            secondary_color: this.siteConfig.secondaryColor,
            accent_color: this.siteConfig.accentColor,
            donate_enabled: this.siteConfig.donateEnabled,
            donate_provider: this.siteConfig.donateProvider,
            donate_name: this.siteConfig.donateName,
            donate_number: this.siteConfig.donateNumber,
            donate_qris_url: this.siteConfig.donateQrisUrl,
            footer_text: this.siteConfig.footerText,
            updated_at: new Date().toISOString()
          };
          const { error } = await this.supabaseClient
            .from('site_config')
            .upsert(payload, { onConflict: 'id' });
          if (error) throw error;
        }
        this.showToast('Konfigurasi situs berhasil disimpan.', 'success');
      } catch (error) {
        this.showToast('Gagal menyimpan konfigurasi: ' + error.message, 'error');
      } finally {
        this.isSavingSiteConfig = false;
      }
    },

    openSiteConfig() {
      if (!this.isAdmin) return;
      this.closeReader();
      this.currentView = 'config';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    async fetchBooks() {
  if (!this.supabaseClient) return;
  try {
    const booksReq = this.supabaseClient.from('books').select('*').order('created_at', { ascending: false });
    const chaptersReq = this.supabaseClient.from('chapters').select('id, book_id, title, chapter_order, is_preview').order('chapter_order', { ascending: true });
    const [booksRes, chRes] = await Promise.all([booksReq, chaptersReq]);
    const { data, error } = booksRes;
    if (error) throw error;

    if (data && data.length > 0) {
      const chaptersByBook = {};
      if (chRes.error) {
        console.warn('Gagal memuat relasi chapters:', chRes.error);
      } else {
        (chRes.data || []).forEach(ch => {
          const bId = String(ch.book_id);
          if (!chaptersByBook[bId]) chaptersByBook[bId] = [];
          chaptersByBook[bId].push(ch);
        });
      }
          this.catalog = data.map(item => {
            const bookIdStr = String(item.id);
            const bookChapters = chaptersByBook[bookIdStr] || (Array.isArray(item.chapters) && item.chapters.length > 0 ? item.chapters : null);
            return {
              id: String(item.id),
              userId: item.user_id || null,
              title: item.title,
              category: item.category,
              contentType: item.content_type === 'Cerpen' ? 'Cerpen' : 'Buku',
              author: item.author,
              authorBio: item.author_bio || null,
              authorPhoto: item.author_photo || null,
              authorLinks: item.author_links || null,
              publisher: item.publisher || '',
              publicationYear: item.publication_year || '',
              isbn: item.isbn || '',
              sourceUrl: item.source_url || '',
              rightsType: item.rights_type || '',
              rightsConfirmedAt: item.rights_confirmed_at || null,
              rightsConfirmedBy: item.rights_confirmed_by || null,
              createdAt: item.created_at ? item.created_at.split('T')[0] : new Date().toISOString().split('T')[0],
              blurb: item.blurb,
              accessType: item.access_type || 'Gratis',
              price: item.price || 0,
              isPrivate: Boolean(item.is_private),
              isDraft: Boolean(item.is_draft),
              coverUrl: item.cover_url || '',
              fileName: item.file_name || null,
              external_link: item.external_link || null,
              fileUrl: item.file_url || null,
              chapters: bookChapters && bookChapters.length > 0 
                ? bookChapters.sort((a, b) => (a.chapter_order || 0) - (b.chapter_order || 0))
                : [{
                    title: 'Bab 1: Pengantar ' + item.title,
                    content: ''
                  }]
            };
          });

          const fetchedCategories = [...new Set(this.catalog.map(b => b.category))];
          this.categories = ['Semua', ...new Set([...this.categories.slice(1), ...fetchedCategories])];

          if (this.currentUser) {
            this.loadAuthorProfile();
          }

          const urlParams = new URLSearchParams(window.location.search);
          const sharedBookId = urlParams.get('book');
          if (sharedBookId) {
            const targetBook = this.catalog.find(b => String(b.id) === String(sharedBookId));
            if (targetBook) {
              this.openBook(targetBook);
            }
          }
        }
      } catch (err) {
        console.error('Gagal mengambil data dari Supabase:', err.message);
      }
    },

    async fetchAuthorStatus() {
      if (!this.supabaseClient || !this.currentUser) { this.authorStatus = null; return; }
            const meta = this.currentUser.user_metadata || {};
      if (!this.authorApplyForm.fullName && meta.full_name) this.authorApplyForm.fullName = meta.full_name;
      if (!this.authorApplyForm.whatsapp && meta.whatsapp) this.authorApplyForm.whatsapp = meta.whatsapp;
      try {
        const { data, error } = await this.supabaseClient
          .from('author_applications')
          .select('status, admin_note')
          .eq('user_id', this.currentUser.id)
          .maybeSingle();
        if (error) throw error;
        this.authorStatus = data ? data.status : 'none';
        this.authorNote = data?.admin_note || '';
      } catch (err) {
        console.warn('Gagal memuat status penulis:', err);
        this.authorStatus = 'none';
      }
      if (this.isAdmin) this.loadApplications(true);
    },

    async submitAuthorApplication() {
      const f = this.authorApplyForm;
      if (!f.fullName.trim() || f.bio.trim().length < 20) {
        this.showToast('Lengkapi nama dan latar belakang (minimal 20 karakter).', 'error');
        return;
      }
      if (!f.agree) {
        this.showToast('Setujui pernyataan hak cipta dulu.', 'error');
        return;
      }
      this.isSubmittingApplication = true;
      try {
        const { data, error } = await this.supabaseClient.rpc('submit_author_application', {
          p_full_name: f.fullName.trim(),
          p_whatsapp: f.whatsapp.trim(),
          p_bio: f.bio.trim(),
          p_sample_url: this.safeUrl(f.sampleUrl),
          p_plan: f.plan.trim()
        });
        if (error) throw error;
        await this.fetchAuthorStatus();
        this.showToast(data === 'ALREADY_APPROVED' ? 'Akun Anda sudah disetujui.' : 'Pengajuan terkirim. Admin akan meninjaunya.', 'success');
      } catch (err) {
        this.showToast('Gagal mengirim pengajuan: ' + (err.message || err), 'error');
      } finally {
        this.isSubmittingApplication = false;
      }
    },

    async openReviewModal() {
      this.isReviewModalOpen = true;
      await this.loadApplications();
    },

    closeReviewModal() {
      this.isReviewModalOpen = false;
    },

    async loadApplications(silent = false) {
      if (!this.isAdmin || !this.supabaseClient) return;
      if (!silent) this.reviewLoading = true;
      try {
        const { data, error } = await this.supabaseClient.rpc('admin_list_author_applications');
        if (error) throw error;
        this.reviewApplications = data || [];
      } catch (err) {
        if (!silent) this.showToast('Gagal memuat pengajuan: ' + (err.message || err), 'error');
      } finally {
        this.reviewLoading = false;
      }
    },

    async reviewApplication(app, status) {
      if (!this.isAdmin) return;
      try {
        const { error } = await this.supabaseClient.rpc('admin_review_author', {
          p_user: app.user_id,
          p_status: status,
          p_note: this.reviewNotes[app.user_id] || ''
        });
        if (error) throw error;
        this.showToast(status === 'approved' ? `${app.email} disetujui sebagai penulis.` : `${app.email} ditolak atau izinnya dicabut.`, 'success');
        await this.loadApplications();
      } catch (err) {
        this.showToast('Gagal menyimpan keputusan: ' + (err.message || err), 'error');
      }
    },
get filteredUsers() {
  const q = this.usersSearch.toLowerCase().trim();
  return this.usersList.filter(u => {
    if (this.usersRoleFilter !== 'Semua' && u.role !== this.usersRoleFilter) return false;
    if (!q) return true;
    return [u.full_name, u.email, u.whatsapp].some(v => String(v || '').toLowerCase().includes(q));
  });
},

async openUsersModal() {
  if (!this.isAdmin) return;
  this.isUsersModalOpen = true;
  await this.loadUsers();
},

closeUsersModal() {
  this.isUsersModalOpen = false;
},

async loadUsers() {
  if (!this.isAdmin || !this.supabaseClient) return;
  this.usersLoading = true;
  try {
    const { data, error } = await this.supabaseClient.rpc('admin_list_users');
    if (error) throw error;
    this.usersList = data || [];
  } catch (err) {
    this.showToast('Gagal memuat data pengguna: ' + (err.message || err), 'error');
  } finally {
    this.usersLoading = false;
  }
},

exportUsersCsv() {
  const esc = v => {
    let s = String(v ?? '');
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  };
  const rows = [['Nama', 'WhatsApp', 'Email', 'Peran', 'Terdaftar']]
    .concat(this.filteredUsers.map(u => [u.full_name, u.whatsapp, u.email, u.role, this.formatDate(u.created_at)]));
  const csv = '\ufeff' + rows.map(r => r.map(esc).join(',')).join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'data-pengguna.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
},
    async fetchUserPurchases() {
      if (!this.supabaseClient || !this.currentUser) return;
      try {
        const { data, error } = await this.supabaseClient
          .from('purchases')
          .select('book_id')
          .eq('user_id', this.currentUser.id);
        if (!error) this.purchasedBookIds = (data || []).map(row => String(row.book_id));
      } catch (err) {
        console.error('Gagal mengambil riwayat pembelian akun:', err);
      }
    },

    async fetchReadingHistory() {
      if (!this.supabaseClient || !this.currentUser) {
        this.readingBookIds = [];
        return;
      }
      this.readingHistoryLoading = true;
      try {
        const { data, error } = await this.supabaseClient
          .from('reading_events')
          .select('book_id, created_at')
          .eq('user_id', this.currentUser.id)
          .in('event_type', ['book_open', 'chapter_read'])
          .order('created_at', { ascending: false })
          .limit(200);
        if (error) throw error;
        this.readingBookIds = [...new Set((data || []).map(row => String(row.book_id)))];
      } catch (err) {
        this.readingBookIds = [];
        console.warn('Gagal memuat riwayat bacaan:', err.message || err);
      } finally {
        this.readingHistoryLoading = false;
      }
    },

    rememberReadBook(book) {
      if (!this.currentUser || !book?.id) return;
      const bookId = String(book.id);
      this.readingBookIds = [bookId, ...this.readingBookIds.filter(id => String(id) !== bookId)];
    },

    toggleDarkMode() {
      this.darkMode = !this.darkMode;
      localStorage.setItem('theme', this.darkMode ? 'dark' : 'light');
      if (this.darkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    },

    get filterCategories() {
      // Filter rak: sembunyikan kategori yang belum punya buku terlihat
      const visible = new Set(
        this.catalog
          .filter(b => !b.isDraft && (!b.isPrivate || (this.currentUser && b.userId === this.currentUser.id)))
          .map(b => b.category)
      );
      return ['Semua', ...this.categories.slice(1).filter(c => visible.has(c) || c === this.selectedCategory)];
    },

    get availableCategories() {
      return this.categories.filter(c => c !== 'Semua');
    },

    get floatingBooks() {
      const q = this.floatingBookSearch ? this.floatingBookSearch.toLowerCase().trim() : '';
      return this.catalog.filter(b => !b.isDraft && (!q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)));
    },

    get authorList() {
      return [...new Set(this.catalog.filter(b => !b.isDraft && b.author).map(b => b.author))].sort();
    },

      // Normalisasi nomor WhatsApp ke format 62xxxxxxxxxx; kembalikan '' jika tidak valid
    normalizeWhatsapp(value) {
      let d = String(value || '').replace(/\D/g, '');
      if (d.startsWith('0')) d = '62' + d.slice(1);
      else if (d.startsWith('8')) d = '62' + d;
      return /^62\d{8,13}$/.test(d) ? d : '';
    },

    switchAuthMode(mode) {
      this.authMode = mode; // 'login' | 'register' | 'forgot'
      this.authError = '';
      this.authSuccess = '';
    },

    async handleAuth() {
      if (!this.supabaseClient) {
        this.authError = 'Layanan database belum terhubung.';
        return;
      }
      this.authLoading = true;
      this.authError = '';
      this.authSuccess = '';

      try {
        const email = this.authEmail.trim();

        if (this.authMode === 'login') {
          const { data, error } = await this.supabaseClient.auth.signInWithPassword({
            email,
            password: this.authPassword
          });
          if (error) throw error;
          this.currentUser = data.user;
          this.authPassword = '';
          this.loadAuthorProfile();
          await this.fetchBooks();

        } else if (this.authMode === 'register') {
          const name = this.authName.trim();
          const wa = this.normalizeWhatsapp(this.authWhatsapp);
          if (name.length < 2) throw new Error('Nama lengkap wajib diisi.');
          if (!wa) throw new Error('Nomor WhatsApp tidak valid. Contoh: 08123456789.');

          const { data, error } = await this.supabaseClient.auth.signUp({
            email,
            password: this.authPassword,
            options: { data: { full_name: name, whatsapp: wa } }
          });
          if (error) throw error;
          this.authSuccess = 'Pendaftaran berhasil! Silakan periksa email Anda jika verifikasi aktif, atau langsung masuk.';
          this.authPassword = '';
          if (data.session) {
            this.currentUser = data.user;
            await this.fetchBooks();
            this.loadAuthorProfile();
          }

        } else if (this.authMode === 'forgot') {
          if (!email) throw new Error('Masukkan alamat email Anda.');
          const { error } = await this.supabaseClient.auth.resetPasswordForEmail(email, {
            redirectTo: window.location.origin + window.location.pathname
          });
          if (error) throw error;
          this.authSuccess = 'Jika email terdaftar, tautan untuk mengatur ulang kata sandi sudah dikirim. Periksa kotak masuk atau folder spam.';
        }
      } catch (err) {
        const rawMsg = String((err && err.message) || '');
        const idMessages = [
          [/invalid login credentials/i, 'Email atau kata sandi salah.'],
          [/email not confirmed/i, 'Email belum diverifikasi. Periksa kotak masuk atau folder spam Anda.'],
          [/user already registered/i, 'Email ini sudah terdaftar. Silakan masuk.'],
          [/rate limit|too many/i, 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.'],
          [/password should be at least/i, 'Kata sandi minimal 6 karakter.']
        ];
        const hit = idMessages.find(([re]) => re.test(rawMsg));
        this.authError = hit ? hit[1] : (rawMsg || 'Terjadi kesalahan saat otentikasi.');
      } finally {
        this.authLoading = false;
      }
    },

    async submitNewPassword() {
      if (this.newPassword.length < 6) {
        this.showToast('Kata sandi minimal 6 karakter.', 'error');
        return;
      }
      if (this.newPassword !== this.newPassword2) {
        this.showToast('Konfirmasi kata sandi tidak sama.', 'error');
        return;
      }
      this.isSavingNewPassword = true;
      try {
        const { error } = await this.supabaseClient.auth.updateUser({ password: this.newPassword });
        if (error) throw error;
        this.newPassword = '';
        this.newPassword2 = '';
        this.isRecoveryModalOpen = false;
        history.replaceState(null, '', window.location.pathname + window.location.search);
        this.showToast('Kata sandi berhasil diperbarui.', 'success');
      } catch (err) {
        this.showToast('Gagal memperbarui kata sandi: ' + (err.message || err), 'error');
      } finally {
        this.isSavingNewPassword = false;
      }
    },

    async handleLogout() {
      this.stopTTS();
      if (this.supabaseClient) {
        await this.supabaseClient.auth.signOut();
      }
      this.usersList = [];
this.isUsersModalOpen = false;
      this.currentUser = null;
      this.scopeFilter = 'all';
      this.purchasedBookIds = [];
      this.readingBookIds = [];
      this.activeBook = null;
      this.activeBookSignedUrl = '';
      localStorage.removeItem('purchasedBookIds');
      this.clearAuthorProfileFromForm();
      this.authorStatus = null;
      this.authorNote = '';
      this.reviewApplications = [];
      this.isReviewModalOpen = false;
      await this.fetchBooks();
    },

    async saveAuthorProfileLocally(profile) {
      if (!this.currentUser) return;
      try {
        const toStore = String(profile.authorPhoto || '').startsWith('data:')
          ? { ...profile, authorPhoto: '' }
          : profile;
        localStorage.setItem('author_profile_' + this.currentUser.id, JSON.stringify(toStore));
      } catch (e) {
        console.warn('Gagal menyimpan profil penulis secara lokal:', e);
      }

      if (this.supabaseClient) {
        try {
          const { error } = await this.supabaseClient
            .from('profiles')
            .upsert({
              id: this.currentUser.id,
              author: profile.author || null,
              author_bio: profile.authorBio || null,
              ...(String(profile.authorPhoto || '').startsWith('data:') ? {} : { author_photo: profile.authorPhoto || null }),
              author_links: profile.authorLinks || {},
              updated_at: new Date().toISOString()
            }, { onConflict: 'id' });
          if (error) console.warn('Gagal sinkronisasi profil ke Supabase:', error.message);
        } catch (err) {
          console.warn('Kesalahan saat upsert profil ke Supabase:', err);
        }
      }
    },

   async loadAuthorProfile() {
  if (!this.currentUser) return;
  try {
    const raw = localStorage.getItem('author_profile_' + this.currentUser.id);
    let profile = raw ? JSON.parse(raw) : null;

    if (this.supabaseClient) {
      const { data, error } = await this.supabaseClient
        .from('profiles')
        .select('author, author_bio, author_photo, author_links')
        .eq('id', this.currentUser.id)
        .maybeSingle();

      if (!error && data) {
        profile = {
          author: data.author || '',
          authorBio: data.author_bio || '',
          authorPhoto: data.author_photo || '',
          authorLinks: {
            instagram: data.author_links?.instagram || '',
            x: data.author_links?.x || '',
            facebook: data.author_links?.facebook || '',
            tiktok: data.author_links?.tiktok || '',
            linkedin: data.author_links?.linkedin || '',
            whatsapp: data.author_links?.whatsapp || '',
            website: data.author_links?.website || ''
          }
        };
        localStorage.setItem('author_profile_' + this.currentUser.id, JSON.stringify(profile));
      }
    }

    if (profile && !this.isEditingId) {
      if (profile.author) this.uploadForm.author = profile.author;
      if (profile.authorBio) this.uploadForm.authorBio = profile.authorBio;
      if (profile.authorPhoto) this.uploadForm.authorPhoto = profile.authorPhoto;
      
      // Salin langsung objek authorLinks tanpa syarat hasAuthorLinks yang memblokir
      if (profile.authorLinks) {
        this.uploadForm.authorLinks = {
          instagram: profile.authorLinks.instagram || '',
          x: profile.authorLinks.x || '',
          facebook: profile.authorLinks.facebook || '',
          tiktok: profile.authorLinks.tiktok || '',
          linkedin: profile.authorLinks.linkedin || '',
          whatsapp: profile.authorLinks.whatsapp || '',
          website: profile.authorLinks.website || ''
        };
      }
    }
  } catch (e) {
    console.warn('Gagal memuat profil penulis:', e);
  }
},

    clearAuthorProfileFromForm() {
      this.uploadForm.author = '';
      this.uploadForm.authorBio = '';
      this.uploadForm.authorPhoto = '';
      this.uploadForm.authorPhotoFile = null;
      this.uploadForm.authorLinks = { instagram: '', x: '', facebook: '', tiktok: '', linkedin: '', whatsapp: '', website: '' };
    },

    openProfileModal() {
      this.profileForm = {
        author: this.uploadForm.author || '',
        authorBio: this.uploadForm.authorBio || '',
        authorPhoto: this.uploadForm.authorPhoto || '',
        authorPhotoFile: null,
        authorLinks: this.uploadForm.authorLinks 
          ? JSON.parse(JSON.stringify(this.uploadForm.authorLinks)) 
          : { instagram: '', x: '', facebook: '', tiktok: '', linkedin: '', whatsapp: '', website: '' }
      };
      this.isProfileModalOpen = true;
    },

    closeProfileModal() {
      if (this.isUpdatingProfile) return;
      this.isProfileModalOpen = false;
      this.profileForm.authorPhotoFile = null;
    },

    handleProfilePhotoUpload(event) {
      const file = event.target.files[0];
      if (file) {
        if (file.size > 2 * 1024 * 1024) {
          this.showToast('Ukuran foto profil melebihi batas 2 MB.', 'error');
          event.target.value = '';
          return;
        }
        this.profileForm.authorPhotoFile = file;
        const reader = new FileReader();
        reader.onload = (e) => { this.profileForm.authorPhoto = e.target.result; };
        reader.readAsDataURL(file);
      }
    },

   async saveProfileModal() {
  if (!this.profileForm.author.trim()) return;
  this.isUpdatingProfile = true;
  try {
    let uploadedPhoto = this.profileForm.authorPhoto;
    if (this.supabaseClient && this.profileForm.authorPhotoFile) {
      const cleanName = this.profileForm.authorPhotoFile.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      const photoPath = `authors/${Date.now()}_${cleanName}`;
      const res = await this.uploadToStorage(SUPABASE_STORAGE_BUCKET, photoPath, this.profileForm.authorPhotoFile);
      if (res) uploadedPhoto = res;
    }

    // Pemetaan eksplisit untuk semua media sosial
    const updated = {
      author: this.profileForm.author.trim(),
      authorBio: this.profileForm.authorBio ? this.profileForm.authorBio.trim() : '',
      authorPhoto: uploadedPhoto ? uploadedPhoto.trim() : '',
      authorLinks: {
        instagram: this.profileForm.authorLinks?.instagram || '',
        x: this.profileForm.authorLinks?.x || '',
        facebook: this.profileForm.authorLinks?.facebook || '',
        tiktok: this.profileForm.authorLinks?.tiktok || '',
        linkedin: this.profileForm.authorLinks?.linkedin || '',
        whatsapp: this.profileForm.authorLinks?.whatsapp || '',
        website: this.profileForm.authorLinks?.website || ''
      }
    };

    await this.saveAuthorProfileLocally(updated);
    await this.loadAuthorProfile();

    this.uploadForm.author = updated.author;
    this.uploadForm.authorBio = updated.authorBio;
    this.uploadForm.authorPhoto = updated.authorPhoto;
    this.uploadForm.authorLinks = { ...updated.authorLinks };

    this.closeProfileModal();
    this.showToast('Profil penulis berhasil diperbarui.', 'success');
  } catch (err) {
    this.showToast('Gagal menyimpan profil: ' + err.message, 'error');
  } finally {
    this.isUpdatingProfile = false;
  }
},

   // Form Upload State
   isDragging: false,
   uploadMessage: { text: '', type: 'success' },
   isEditingId: null,
   uploadForm: {
     title: '',
     author: '',
     authorBio: '',
     authorPhoto: '',
     authorPhotoFile: null,
     authorLinks: {
       instagram: '',
       x: '',
       facebook: '',
       tiktok: '',
       linkedin: '',
       whatsapp: '',
       website: ''
     },
     foreword: '',
     introduction: '',
     glossary: '',
     bibliography: '',
     category: 'Teknologi & AI',
     contentType: 'Buku',
     accessType: 'Gratis',
     price: 0,
     isPrivate: 'false',
     coverUrl: '',
     coverFile: null,
     external_link: '',
     blurb: '',
    publisher: '',
    publicationYear: '',
    isbn: '',
    sourceUrl: '',
    rightsType: '',
    rightsAccepted: false,
     chapters: [
       { title: '', content: '', subchapters: [] }
     ],
     file: null,
     fileName: '',
     fileSize: '',
     fileExtension: '',
     fileUrl: ''
   },

   addChapter() {
     this.uploadForm.chapters.push({ title: '', content: '', subchapters: [] });
   },

   addSubchapter(index) {
     this.uploadForm.chapters[index].subchapters.push({ title: '', content: '' });
   },

   removeSubchapter(chapterIndex, subchapterIndex) {
     this.uploadForm.chapters[chapterIndex].subchapters.splice(subchapterIndex, 1);
   },

   removeChapter(index) {
     if (this.uploadForm.chapters.length > 1) {
       this.uploadForm.chapters.splice(index, 1);
     }
   },

   getChapterSubchapter(chapter) {
     const match = chapter?.title?.match(/^\[subbab:(\d+)\.(\d+)\]\s*(.*)$/i);
     if (!match) return null;
     return { parentIndex: Number(match[1]), subchapterIndex: Number(match[2]), title: match[3] };
   },

   isSubchapter(chapter) {
     return Boolean(this.getChapterSubchapter(chapter));
   },

   getChapterDisplayTitle(chapter) {
     return this.getChapterSubchapter(chapter)?.title || chapter?.title || '';
   },

   // Judul yang berasal dari kolom Pembuka/Penutup, bukan bab bernomor
   isFrontBackMatter(chapter) {
     const t = (this.getChapterDisplayTitle(chapter) || '').trim();
     return /^(kata pengantar|prakata|pendahuluan|glosarium|daftar pustaka)$/i.test(t);
   },

   getMatterLabel(chapter) {
     const t = (this.getChapterDisplayTitle(chapter) || '').trim();
     return /^(glosarium|daftar pustaka)$/i.test(t) ? 'Penutup' : 'Pembuka';
   },

   getChapterLabel(chapter, index) {
     const chapters = this.activeBook?.chapters;
     if (!chapters) return `Bab ${index + 1}`;
     const sub = this.getChapterSubchapter(chapter);
     if (sub) {
       // parentIndex tersimpan sebagai posisi di daftar utama; ubah ke nomor Bab sesungguhnya
       const mains = chapters.filter(c => !this.isSubchapter(c));
       const num = mains.slice(0, sub.parentIndex).filter(c => !this.isFrontBackMatter(c)).length;
       return `Subbab ${num || sub.parentIndex}.${sub.subchapterIndex}`;
     }
     if (this.isFrontBackMatter(chapter)) return this.getMatterLabel(chapter);
     const n = chapters
       .slice(0, index + 1)
       .filter(c => !this.isSubchapter(c) && !this.isFrontBackMatter(c)).length;
     return `Bab ${n}`;
   },

   getChapterBadge(chapter, index) {
     if (this.isSubchapter(chapter)) return this.getChapterSubchapter(chapter).subchapterIndex;
     if (this.isFrontBackMatter(chapter)) return '•';
     return this.getChapterLabel(chapter, index).replace('Bab ', '');
   },

   prepareChaptersForEditing(chapters) {
     const mainChapters = [];
     chapters.forEach(chapter => {
       const subchapter = this.getChapterSubchapter(chapter);
       if (subchapter && mainChapters[subchapter.parentIndex - 1]) {
         mainChapters[subchapter.parentIndex - 1].subchapters.push({
           title: subchapter.title,
           content: chapter.content || ''
         });
       } else {
         mainChapters.push({
           title: subchapter ? subchapter.title : chapter.title || '',
           content: chapter.content || '',
           subchapters: []
         });
       }
     });
     return mainChapters.length ? mainChapters : [{ title: '', content: '', subchapters: [] }];
   },

   // Data Katalogs
   catalog: [],

   get filteredBooks() {
     return this.catalog.filter(book => {
       if (book.isPrivate && (!this.currentUser || book.userId !== this.currentUser.id)) return false;
       if (book.isDraft && (this.scopeFilter !== 'my-books' || !this.currentUser || book.userId !== this.currentUser.id)) return false;

      if (this.scopeFilter === 'purchased' && !this.purchasedBookIds.map(String).includes(String(book.id))) return false;
      if (this.scopeFilter === 'reading' && !this.readingBookIds.map(String).includes(String(book.id))) return false;

       if (this.scopeFilter === 'my-books') {
         if (!this.currentUser || book.userId !== this.currentUser.id) return false;
       }

       const matchesCategory = this.selectedCategory === 'Semua' || book.category === this.selectedCategory;
       const matchesContentType = this.selectedContentType === 'Semua' || (book.contentType || 'Buku') === this.selectedContentType;
       const matchesAccess = this.selectedAccess === 'Semua' || book.accessType === this.selectedAccess;
       const matchesAuthor = this.selectedAuthor === 'Semua Penulis' || book.author === this.selectedAuthor;
       
       const q = this.searchQuery.toLowerCase().trim();
       const matchesQuery = q === '' || 
                            book.title.toLowerCase().includes(q) || 
                            book.author.toLowerCase().includes(q);

       return matchesCategory && matchesContentType && matchesAccess && matchesAuthor && matchesQuery;
     }).sort((a, b) => {
       if (this.sortBy === 'title') return a.title.localeCompare(b.title);
       if (this.sortBy === 'author') return a.author.localeCompare(b.author);
       if (this.sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
       return 0;
     });
   },

   get totalPages() {
     return Math.max(1, Math.ceil(this.filteredBooks.length / this.perPage));
   },

   get pagedBooks() {
     const start = (this.currentPage - 1) * this.perPage;
     return this.filteredBooks.slice(start, start + this.perPage);
   },

   get pageNumbers() {
     const total = this.totalPages, cur = this.currentPage;
     const pages = [];
     for (let i = 1; i <= total; i++) {
       if (i === 1 || i === total || Math.abs(i - cur) <= 1) pages.push(i);
       else if (pages[pages.length - 1] !== '...') pages.push('...');
     }
     return pages;
   },

   goToPage(n) {
     if (n < 1 || n > this.totalPages) return;
     this.currentPage = n;
     window.scrollTo({ top: 0, behavior: 'smooth' });
   },

   handleFileChange(event) {
     const files = event.target.files;
     if (files && files.length > 0) {
       this.processSelectedFile(files[0]);
     }
   },

   handleFileDrop(event) {
     this.isDragging = false;
     const files = event.dataTransfer.files;
     if (files && files.length > 0) {
       this.processSelectedFile(files[0]);
     }
   },

   processSelectedFile(file) {
     const MAX_DOC_SIZE_MB = 15;
     if (file.size > MAX_DOC_SIZE_MB * 1024 * 1024) {
       this.showToast(`Ukuran berkas melebihi batas maksimal ${MAX_DOC_SIZE_MB} MB.`, 'error');
       this.clearFile();
       return;
     }

     this.uploadForm.file = file;
     this.uploadForm.fileName = file.name;
     
     const sizeInKB = (file.size / 1024).toFixed(1);
     this.uploadForm.fileSize = file.size > 1024 * 1024 
       ? `${(file.size / (1024 * 1024)).toFixed(2)} MB` 
       : `${sizeInKB} KB`;

     const ext = file.name.split('.').pop().toUpperCase();
     this.uploadForm.fileExtension = ext;

     if (!this.uploadForm.title) {
       const cleanName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
       this.uploadForm.title = cleanName.replace(/[-_]/g, ' ');
     }

     if (file.name.split('.').pop().toLowerCase() === 'docx') this.importDocx(file);
     const textExtensions = ['txt', 'md', 'markdown', 'html', 'json'];
     const fileExtLower = file.name.split('.').pop().toLowerCase();
     if (textExtensions.includes(fileExtLower)) {
       const reader = new FileReader();
       reader.onload = (e) => {
         const text = e.target.result;
         if (this.uploadForm.chapters.length > 0 && !this.uploadForm.chapters[0].content) {
           this.uploadForm.chapters[0].content = this.normalizeChapterContent(text);
         }
       };
       reader.readAsText(file);
     }
   },

   handleCoverUpload(event) {
     const file = event.target.files[0];
     if (file) {
       const MAX_IMG_SIZE_MB = 2;
       if (file.size > MAX_IMG_SIZE_MB * 1024 * 1024) {
         this.showToast(`Ukuran gambar sampul melebihi ${MAX_IMG_SIZE_MB} MB.`, 'error');
         event.target.value = '';
         return;
       }

       if (!file.type.startsWith('image/')) {
         this.showToast('Silakan pilih berkas gambar yang valid (JPG, PNG, WebP).', 'error');
         return;
       }
       this.uploadForm.coverFile = file;
       const reader = new FileReader();
       reader.onload = (e) => {
         this.uploadForm.coverUrl = e.target.result;
       };
       reader.readAsDataURL(file);
     }
   },

   handleAuthorPhotoUpload(event) {
     const file = event.target.files[0];
     if (file) {
       const MAX_IMG_SIZE_MB = 2;
       if (file.size > MAX_IMG_SIZE_MB * 1024 * 1024) {
         this.showToast(`Ukuran foto penulis melebihi ${MAX_IMG_SIZE_MB} MB.`, 'error');
         event.target.value = '';
         return;
       }
       if (!file.type.startsWith('image/')) {
         this.showToast('Silakan pilih berkas gambar yang valid (JPG, PNG, WebP).', 'error');
         return;
       }
       this.uploadForm.authorPhotoFile = file;
       const reader = new FileReader();
       reader.onload = (e) => {
         this.uploadForm.authorPhoto = e.target.result;
       };
       reader.readAsDataURL(file);
     }
   },

   handleEditAuthorPhotoUpload(event) {
     const file = event.target.files[0];
     if (file) {
       const MAX_IMG_SIZE_MB = 2;
       if (file.size > MAX_IMG_SIZE_MB * 1024 * 1024) {
         this.showToast(`Ukuran foto penulis melebihi ${MAX_IMG_SIZE_MB} MB.`, 'error');
         event.target.value = '';
         return;
       }
       if (!file.type.startsWith('image/')) {
         this.showToast('Silakan pilih berkas gambar yang valid (JPG, PNG, WebP).', 'error');
         return;
       }
       this.editForm.authorPhotoFile = file;
       const reader = new FileReader();
       reader.onload = (e) => {
         this.editForm.authorPhoto = e.target.result;
       };
       reader.readAsDataURL(file);
     }
   },

   clearFile() {
     this.uploadForm.file = null;
     this.uploadForm.fileName = '';
     this.uploadForm.fileSize = '';
     this.uploadForm.fileExtension = '';
     this.uploadForm.fileUrl = '';
     if (this.$refs.fileInput) {
       this.$refs.fileInput.value = '';
     }
   },
async compressImage(file, maxWidth = 600, quality = 0.78) {
  if (!file.type.startsWith('image/') || /svg|gif/.test(file.type)) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, maxWidth / bitmap.width);
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    if (bitmap.close) bitmap.close();
    const blob = await new Promise(res => canvas.toBlob(res, 'image/webp', quality));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.webp', { type: 'image/webp' });
  } catch (e) {
    return file;
  }
},
   async uploadToStorage(bucketName, filePath, file) {
    if (/^(covers|authors)\//.test(filePath)) {
  file = await this.compressImage(file, filePath.startsWith('covers/') ? 600 : 256);
  filePath = filePath.replace(/\.[^./]+$/, '') + '.' + file.name.split('.').pop().toLowerCase();
}
     const fileExtension = file.name.split('.').pop().toLowerCase();
     const contentType = fileExtension === 'pdf' ? 'application/pdf' : file.type || 'application/octet-stream';
     const { error: uploadError } = await this.supabaseClient.storage
       .from(bucketName)
       .upload(filePath, file, {
       cacheControl: '31536000',
         upsert: true,
         contentType
       });

     if (uploadError) {
       throw new Error(`Unggah berkas [${filePath}] gagal: ${uploadError.message}`);
     }

     const { data } = this.supabaseClient.storage
       .from(bucketName)
       .getPublicUrl(filePath);

     return data?.publicUrl || '';
   },

   async saveNewBook(asDraft = false) {
     if (asDraft) {
       if (!this.currentUser) { this.showToast('Masuk dulu untuk menyimpan draft.', 'error'); return; }
       if (!this.uploadForm.title.trim()) { this.showToast('Isi judul buku dulu sebelum menyimpan draft.', 'error'); return; }
     } else if (!this.uploadForm.rightsAccepted || !this.uploadForm.rightsType) {
       this.showToast('Pilih dasar hak dan setujui pernyataan hak cipta sebelum menyimpan buku.', 'error');
       return;
     }

     const preliminaryChapters = [];
     if (this.uploadForm.foreword && this.uploadForm.foreword.trim()) {
       preliminaryChapters.push({
         title: 'Kata Pengantar',
         content: this.plainTextToHtml(this.uploadForm.foreword)
       });
     }
     if (this.uploadForm.introduction && this.uploadForm.introduction.trim()) {
       preliminaryChapters.push({
         title: 'Pendahuluan',
         content: this.plainTextToHtml(this.uploadForm.introduction)
       });
     }

     const userChapters = this.uploadForm.chapters
       .filter(chap => chap.title.trim() || chap.content.trim() || chap.subchapters?.some(subchap => subchap.title.trim() || subchap.content.trim()))
       .map((chap, idx) => ({
         title: chap.title.trim() || `Bab ${idx + 1}: ${this.uploadForm.title.trim() || 'Materi'}`,
         content: this.normalizeChapterContent(chap.content.trim()) || (idx === 0 
           ? `<p>${this.uploadForm.blurb.trim()}</p><p class="text-xs text-slate-500 mt-4 italic">Dokumen terlampir: ${this.uploadForm.fileName || 'Tidak ada file fisik'}</p>`
           : '<p class="text-slate-400 italic">Konten bab ini belum tersedia.</p>'),
         subchapters: chap.subchapters || []
       }));

     const concludingChapters = [];
     if (this.uploadForm.glossary && this.uploadForm.glossary.trim()) {
       concludingChapters.push({
         title: 'Glosarium',
         content: this.plainTextToHtml(this.uploadForm.glossary)
       });
     }
     if (this.uploadForm.bibliography && this.uploadForm.bibliography.trim()) {
       concludingChapters.push({
         title: 'Daftar Pustaka',
         content: this.plainTextToHtml(this.uploadForm.bibliography)
       });
     }

     const formattedUserChapters = userChapters.flatMap((chapter, index) => {
       const parentIndex = preliminaryChapters.length + index + 1;
       return [
         { title: chapter.title, content: chapter.content },
         ...chapter.subchapters
           .filter(subchapter => subchapter.title.trim() || subchapter.content.trim())
           .map((subchapter, subIndex) => ({
             title: `[subbab:${parentIndex}.${subIndex + 1}] ${subchapter.title.trim() || `Subbab ${parentIndex}.${subIndex + 1}`}`,
             content: this.normalizeChapterContent(subchapter.content.trim()) || '<p class="text-slate-400 italic">Konten subbab ini belum tersedia.</p>'
           }))
       ];
     });
     let formattedChapters = [...preliminaryChapters, ...formattedUserChapters, ...concludingChapters];
     if (formattedChapters.length === 0 && !asDraft) {
       formattedChapters = [{
         title: `Bab 1: Pengantar ${this.uploadForm.title.trim() || 'Materi'}`,
         content: `<p>${this.uploadForm.blurb.trim()}</p><p class="text-xs text-slate-500 mt-4 italic">Dokumen terlampir: ${this.uploadForm.fileName || 'Tidak ada file fisik'}</p>`
       }];
     }

     if (this.isEditingId) {
       const targetId = this.isEditingId;
       if (this.supabaseClient) {
         this.isSaving = true;
         try {
           let coverUrlToSave = this.uploadForm.coverUrl || '';
           if (this.uploadForm.coverFile) {
             const cleanCoverName = this.uploadForm.coverFile.name.replace(/[^a-zA-Z0-9._-]/g, '_');
             const coverPath = `covers/${Date.now()}_${cleanCoverName}`;
             const uploadedCoverUrl = await this.uploadToStorage(SUPABASE_STORAGE_BUCKET, coverPath, this.uploadForm.coverFile);
             if (uploadedCoverUrl) this.uploadForm.coverUrl = uploadedCoverUrl;
           }

           let authorPhotoToSave = this.uploadForm.authorPhoto ? this.uploadForm.authorPhoto.trim() : null;
           if (this.uploadForm.authorPhotoFile) {
             const cleanPhotoName = this.uploadForm.authorPhotoFile.name.replace(/[^a-zA-Z0-9._-]/g, '_');
             const photoPath = `authors/${Date.now()}_${cleanPhotoName}`;
             const uploadedPhotoUrl = await this.uploadToStorage(SUPABASE_STORAGE_BUCKET, photoPath, this.uploadForm.authorPhotoFile);
             if (uploadedPhotoUrl) this.uploadForm.authorPhoto = uploadedPhotoUrl;
           }

           let fileUrlToSave = this.uploadForm.fileUrl || null;
           if (this.uploadForm.file) {
             const cleanDocName = this.uploadForm.file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
             const docPath = `documents/${Date.now()}_${cleanDocName}`;
             const uploadedDocUrl = await this.uploadToStorage(SUPABASE_STORAGE_BUCKET, docPath, this.uploadForm.file);
             if (uploadedDocUrl) this.uploadForm.fileUrl = uploadedDocUrl;
           }

           const calculatedAccess = Number(this.uploadForm.price) > 0 ? 'Berbayar' : this.uploadForm.accessType;

           const updatePayload = {
             title: this.uploadForm.title.trim(),
             author: this.uploadForm.author.trim(),
             author_bio: this.uploadForm.authorBio?.trim() || null,
             author_photo: this.uploadForm.authorPhoto?.trim() || null,
             author_links: this.uploadForm.authorLinks || null,
             category: this.uploadForm.category,
             content_type: this.uploadForm.contentType,
             access_type: calculatedAccess,
             price: calculatedAccess === 'Berbayar' ? Number(this.uploadForm.price) || 0 : 0,
             is_private: this.uploadForm.isPrivate === 'true',
             cover_url: this.uploadForm.coverUrl || '',
             blurb: this.uploadForm.blurb.trim(),
             external_link: this.uploadForm.external_link?.trim() || null,
             file_url: this.uploadForm.fileUrl || fileUrlToSave,
             file_name: this.uploadForm.fileName || null,
             is_draft: Boolean(asDraft),
             ...this.getBookMetadataPayload(this.uploadForm)
           };

           const { data: updatedData, error: updateErr } = await this.supabaseClient
             .from('books')
             .update(updatePayload)
             .eq('id', targetId)
             .select('id');

             if (updateErr && (updateErr.message?.includes('content_type') || updateErr.details?.includes('content_type'))) {
               delete updatePayload.content_type;
               const retry = await this.supabaseClient
                 .from('books')
                 .update(updatePayload)
                 .eq('id', targetId)
                 .select('id');
               if (retry.error) throw retry.error;
             } else if (updateErr) {
               throw updateErr;
             }
           if (!updatedData || updatedData.length === 0) throw new Error('Pembaruan buku ditolak oleh izin database (RLS) atau buku tidak ditemukan.');

           const { data: oldChapterRows, error: oldChapterErr } = await this.supabaseClient
             .from('chapters')
             .select('title, content, chapter_order, is_preview')
             .eq('book_id', targetId);
           if (oldChapterErr) throw oldChapterErr;
           const { error: delChapterErr } = await this.supabaseClient
             .from('chapters')
             .delete()
             .eq('book_id', targetId);
           if (delChapterErr) throw delChapterErr;
           const updatedChapterRows = formattedChapters.map((chap, index) => ({
             book_id: targetId,
             title: chap.title,
             content: chap.content,
             chapter_order: index + 1,
             is_preview: index === 0 || this.uploadForm.accessType !== 'Berbayar'
           }));
           const { error: insChapterErr } = await this.supabaseClient
             .from('chapters')
             .insert(updatedChapterRows);
           if (insChapterErr) {
             if (oldChapterRows && oldChapterRows.length) {
               await this.supabaseClient
                 .from('chapters')
                 .insert(oldChapterRows.map(r => ({ ...r, book_id: targetId })));
             }
             throw new Error('Bab gagal disimpan, bab lama sudah dipulihkan. Rincian: ' + insChapterErr.message);
           }
           
           await this.fetchBooks();
         } catch (err) {
           this.uploadMessage = { text: 'Gagal memperbarui: ' + err.message, type: 'error' };
           this.isSaving = false;
           return;
         } finally {
           this.isSaving = false;
         }
       }

       const bookIdx = this.catalog.findIndex(b => b.id === targetId);
       if (bookIdx !== -1) {
         this.catalog[bookIdx].title = this.uploadForm.title.trim();
         this.catalog[bookIdx].author = this.uploadForm.author.trim();
         this.catalog[bookIdx].publisher = this.uploadForm.publisher.trim() || null;
         this.catalog[bookIdx].publicationYear = Number(this.uploadForm.publicationYear) || null;
         this.catalog[bookIdx].isbn = this.uploadForm.isbn.trim() || null;
         this.catalog[bookIdx].sourceUrl = this.safeUrl(this.uploadForm.sourceUrl) || null;
         this.catalog[bookIdx].rightsType = this.uploadForm.rightsType;
         this.catalog[bookIdx].rightsConfirmedAt = new Date().toISOString();
         this.catalog[bookIdx].rightsConfirmedBy = this.currentUser?.id || null;
         this.catalog[bookIdx].category = this.uploadForm.category;
         this.catalog[bookIdx].contentType = this.uploadForm.contentType;
         this.catalog[bookIdx].chapters = formattedChapters;
         this.catalog[bookIdx].blurb = this.uploadForm.blurb.trim();
         this.catalog[bookIdx].price = Number(this.uploadForm.price) || 0;
         this.catalog[bookIdx].coverUrl = this.uploadForm.coverUrl;
         this.catalog[bookIdx].external_link = this.uploadForm.external_link;
         this.catalog[bookIdx].fileUrl = this.uploadForm.fileUrl;
         this.catalog[bookIdx].fileName = this.uploadForm.fileName;
         this.catalog[bookIdx].isDraft = Boolean(asDraft);
         this.showToast(asDraft ? 'Draft diperbarui.' : 'Perubahan tersimpan.', 'success');
         if (asDraft) this.scopeFilter = 'my-books';
       }
       this.cancelEditMode();
       this.goToCatalog();
       return;
     }

     this.saveAuthorProfileLocally({
       author: this.uploadForm.author.trim(),
       authorBio: this.uploadForm.authorBio ? this.uploadForm.authorBio.trim() : '',
       authorPhoto: this.uploadForm.authorPhoto ? this.uploadForm.authorPhoto.trim() : '',
       authorLinks: this.uploadForm.authorLinks || {}
     });
     const calculatedAccess = Number(this.uploadForm.price) > 0 ? 'Berbayar' : this.uploadForm.accessType;

     const newBook = {
       id: 'book-' + Date.now(),
       isDraft: Boolean(asDraft),
       userId: this.currentUser?.id || null,
       title: this.uploadForm.title.trim(),
       author: this.uploadForm.author.trim(),
       authorBio: this.uploadForm.authorBio ? this.uploadForm.authorBio.trim() : null,
       authorPhoto: this.uploadForm.authorPhoto ? this.uploadForm.authorPhoto.trim() : null,
       authorLinks: this.uploadForm.authorLinks || null,
       category: this.uploadForm.category,
       contentType: this.uploadForm.contentType,
       accessType: calculatedAccess,
       price: calculatedAccess === 'Berbayar' ? Number(this.uploadForm.price) || 0 : 0,
       createdAt: new Date().toISOString().split('T')[0],
       blurb: this.uploadForm.blurb.trim(),
       isPrivate: this.uploadForm.isPrivate === 'true',
       coverUrl: this.uploadForm.coverUrl.trim(),
       external_link: this.uploadForm.external_link.trim() || null,
       fileName: this.uploadForm.fileName || null,
       fileUrl: this.uploadForm.fileUrl || null,
        publisher: this.uploadForm.publisher.trim() || null,
        publicationYear: Number(this.uploadForm.publicationYear) || null,
        isbn: this.uploadForm.isbn.trim() || null,
        sourceUrl: this.safeUrl(this.uploadForm.sourceUrl) || null,
        rightsType: this.uploadForm.rightsType,
        rightsConfirmedAt: new Date().toISOString(),
        rightsConfirmedBy: this.currentUser?.id || null,
       chapters: formattedChapters
     };

     if (this.supabaseClient) {
       this.isSaving = true;
       try {
         if (this.uploadForm.coverFile) {
           const cleanCoverName = this.uploadForm.coverFile.name.replace(/[^a-zA-Z0-9._-]/g, '_');
           const coverPath = `covers/${Date.now()}_${cleanCoverName}`;
           const uploadedCoverUrl = await this.uploadToStorage(SUPABASE_STORAGE_BUCKET, coverPath, this.uploadForm.coverFile);
           if (uploadedCoverUrl) {
             newBook.coverUrl = uploadedCoverUrl;
           }
         }

         if (this.uploadForm.authorPhotoFile) {
           const cleanPhotoName = this.uploadForm.authorPhotoFile.name.replace(/[^a-zA-Z0-9._-]/g, '_');
           const photoPath = `authors/${Date.now()}_${cleanPhotoName}`;
           const uploadedPhotoUrl = await this.uploadToStorage(SUPABASE_STORAGE_BUCKET, photoPath, this.uploadForm.authorPhotoFile);
           if (uploadedPhotoUrl) {
             newBook.authorPhoto = uploadedPhotoUrl;
           }
         }

         if (this.uploadForm.file) {
           const cleanDocName = this.uploadForm.file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
           const docPath = `documents/${Date.now()}_${cleanDocName}`;
           const uploadedDocUrl = await this.uploadToStorage(SUPABASE_STORAGE_BUCKET, docPath, this.uploadForm.file);
           if (uploadedDocUrl) {
             newBook.fileUrl = uploadedDocUrl;
           }
         }

         const bookPayload = {
           title: newBook.title,
           author: newBook.author,
           author_bio: newBook.authorBio,
           author_photo: newBook.authorPhoto,
           author_links: newBook.authorLinks,
           category: newBook.category,
           content_type: newBook.contentType,
           access_type: newBook.accessType,
           price: newBook.price,
           is_private: newBook.isPrivate,
           cover_url: newBook.coverUrl,
           blurb: newBook.blurb,
           ...this.getBookMetadataPayload(this.uploadForm)
         };

         if (this.currentUser?.id) bookPayload.user_id = this.currentUser.id;
         bookPayload.is_draft = Boolean(asDraft);
         if (newBook.external_link) bookPayload.external_link = newBook.external_link;
         if (newBook.fileUrl) bookPayload.file_url = newBook.fileUrl;
         if (newBook.fileName) bookPayload.file_name = newBook.fileName;

         let { data, error } = await this.supabaseClient
           .from('books')
           .insert([bookPayload])
           .select('id')
           .single();

         if (error && (error.message?.includes('author_bio') || error.message?.includes('author_photo') || error.message?.includes('author_links'))) {
           delete bookPayload.author_bio;
           delete bookPayload.author_photo;
           delete bookPayload.author_links;
           const retry = await this.supabaseClient
             .from('books')
             .insert([bookPayload])
             .select('id')
             .single();
           data = retry.data;
           error = retry.error;
         }

           if (error && (error.message?.includes('content_type') || error.details?.includes('content_type'))) {
             delete bookPayload.content_type;
             const retry = await this.supabaseClient
               .from('books')
               .insert([bookPayload])
               .select('id')
               .single();
             data = retry.data;
             error = retry.error;
           }

         if (error) throw error;
         if (!data) throw new Error('Gagal menambahkan buku baru (RLS Supabase membatasi penambahan data).');
         if (data) {
           newBook.id = String(data.id);

           const chapterRows = newBook.chapters.map((chap, index) => ({
             book_id: data.id,
             title: chap.title,
             content: chap.content,
             chapter_order: index + 1,
             is_preview: index === 0 || newBook.accessType !== 'Berbayar'
           }));

           const { error: chapterInsertErr } = await this.supabaseClient
             .from('chapters')
             .insert(chapterRows);
           if (chapterInsertErr) {
             await this.supabaseClient.from('books').delete().eq('id', data.id);
             throw new Error('Bab gagal disimpan, buku dibatalkan. Rincian: ' + chapterInsertErr.message);
           }
         }
       } catch (err) {
         const detailedError = err?.message || err?.details || JSON.stringify(err);
         console.error('Supabase upload/insert error:', detailedError, err);
         this.uploadMessage = { text: 'Gagal menyimpan ke database Supabase: ' + detailedError, type: 'error' };
         this.isSaving = false;
         return;
       } finally {
         this.isSaving = false;
       }
     }

     this.catalog.unshift(newBook);
     if (asDraft) { this.scopeFilter = 'my-books'; this.showToast('Draft tersimpan. Lanjutkan kapan saja lewat tab Buku Saya.', 'success'); }
     else { this.showToast('Buku berhasil diterbitkan.', 'success'); }
     this.clearFile();
     this.uploadForm.title = '';
    this.uploadForm.publisher = '';
    this.uploadForm.publicationYear = '';
    this.uploadForm.isbn = '';
    this.uploadForm.sourceUrl = '';
    this.uploadForm.rightsType = '';
    this.uploadForm.rightsAccepted = false;
     this.uploadForm.category = 'Teknologi & AI';
     this.uploadForm.isPrivate = 'false';
     this.uploadForm.fileName = '';
     this.uploadForm.authorPhotoFile = null;
     this.loadAuthorProfile();
     this.uploadForm.foreword = '';
     this.uploadForm.introduction = '';
     this.uploadForm.glossary = '';
     this.uploadForm.bibliography = '';
     this.uploadForm.blurb = '';
     this.uploadForm.category = 'Teknologi & AI';
     this.uploadForm.contentType = 'Buku';
     this.uploadForm.accessType = 'Gratis';
     this.uploadForm.price = 0;
     this.uploadForm.coverUrl = '';
     this.uploadForm.coverFile = null;
     this.uploadForm.external_link = '';
     this.uploadForm.fileUrl = '';
    this.uploadForm.chapters = [{ title: '', content: '', subchapters: [] }];
     this.currentView = 'catalog';
     window.scrollTo({ top: 0, behavior: 'smooth' });
   },

   extractStoragePath(publicUrl, bucketName) {
     if (!publicUrl) return null;
     try {
       let path = publicUrl;
       if (path.includes(`/${bucketName}/`)) {
         const marker = `/${bucketName}/`;
         const index = path.indexOf(marker);
         path = path.substring(index + marker.length);
       }
       path = path.split('?')[0];
       return decodeURIComponent(path);
     } catch (e) {
       return null;
     }
   },

   safeUrl(url) {
     if (!url || typeof url !== 'string') return '';
     const trimmed = url.trim();
     return /^https?:\/\//i.test(trimmed) ? trimmed : '';
   },

   getBookMetadataPayload(form) {
     return {
       publisher: form.publisher.trim() || null,
       publication_year: Number(form.publicationYear) || null,
       isbn: form.isbn.trim() || null,
       source_url: this.safeUrl(form.sourceUrl) || null,
       rights_type: form.rightsType || null,
       rights_confirmed_at: form.rightsAccepted ? new Date().toISOString() : null,
       rights_confirmed_by: form.rightsAccepted ? this.currentUser?.id || null : null
     };
   },

   hasBookMetadata(book) {
     return Boolean(book?.publisher || book?.publicationYear || book?.isbn || book?.sourceUrl || book?.rightsType);
   },

   getRightsTypeLabel(rightsType) {
     return {
       original: 'Karya sendiri',
       permission: 'Izin pemegang hak',
       public_domain: 'Domain publik',
       open_license: 'Lisensi terbuka'
     }[rightsType] || 'Belum dicantumkan';
   },

   getReportBookUrl(book) {
     if (!book) return '#'; // Pengaman agar tidak error jika activeBook null
     const message = `Halo Admin, saya ingin melaporkan buku berikut:\nJudul: ${book.title}\nPenulis: ${book.author}\nTautan: ${this.getShareBookLink(book)}\n\nAlasan laporan: `;
     return `https://wa.me/${this.adminWaNumber}?text=${encodeURIComponent(message)}`;
   },

   getAuthorInitials(name) {
     if (!name) return 'WB';
     return name
       .split(' ')
       .filter(Boolean)
       .slice(0, 2)
       .map(part => part[0].toUpperCase())
       .join('');
   },

   // ===== Normalisasi konten bab (teks Word -> paragraf) =====
   hasBlockHtml(s) {
     return /<\s*(p|h[1-6]|ul|ol|li|table|blockquote|div|section|pre|br)\b/i.test(s);
   },

   escapeHtml(s) {
     return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
   },

   plainTextToHtml(text) {
     const t = String(text).replace(/\r\n?/g, '\n').trim();
     if (!t) return '';
     const hasInlineTags = /<[a-z][\s\S]*>/i.test(t);
     // Teks dari Word biasanya hanya satu \n antar paragraf: tiap baris = paragraf
     const paras = t.split(/\n+/);
     return paras
       .map(p => p.trim())
       .filter(Boolean)
       .map(p => {
         const body = hasInlineTags ? p : this.escapeHtml(p);
         return `<p>${body.replace(/\n/g, '<br>')}</p>`;
       })
       .join('');
   },

   normalizeChapterContent(raw) {
     if (!raw || !String(raw).trim()) return raw || '';
     return this.hasBlockHtml(raw) ? raw : this.plainTextToHtml(raw);
   },

   // ===== Pembersih paste dari Word =====
   cleanPastedHtml(html) {
     const doc = new DOMParser().parseFromString(html, 'text/html');
     doc.querySelectorAll('style,script,meta,link,xml').forEach(n => n.remove());
     const allowed = new Set(['P','H1','H2','H3','H4','UL','OL','LI','B','STRONG','I','EM','U','BR','TABLE','THEAD','TBODY','TR','TH','TD','BLOCKQUOTE','A','SUB','SUP']);
     const walk = (node) => {
       let out = '';
       node.childNodes.forEach(c => {
         if (c.nodeType === 3) {
           out += this.escapeHtml(c.nodeValue.replace(/\s+/g, ' '));
         } else if (c.nodeType === 1) {
           const tag = c.tagName;
           const inner = walk(c);
           if (!allowed.has(tag)) { out += inner; return; }
           const t = tag.toLowerCase();
           if (tag === 'BR') {
             out += '<br>';
           } else if (tag === 'A') {
             const h = c.getAttribute('href') || '';
             out += /^https?:/i.test(h)
               ? `<a href="${h.replace(/"/g, '&quot;')}" target="_blank" rel="noopener noreferrer">${inner}</a>`
               : inner;
           } else {
             out += `<${t}>${inner}</${t}>`;
           }
         }
       });
       return out;
     };
     return walk(doc.body).replace(/<p>\s*<\/p>/g, '');
   },

   handleContentPaste(e, obj) {
     const html = e.clipboardData && e.clipboardData.getData('text/html');
     if (!html) return; // teks polos: biarkan, nanti dinormalisasi saat render/simpan
     e.preventDefault();
     const clean = this.cleanPastedHtml(html);
     const ta = e.target;
     const s = ta.selectionStart, en = ta.selectionEnd;
     const cur = obj.content || '';
     obj.content = cur.slice(0, s) + clean + cur.slice(en);
   },

   async loadMammoth() {
     if (window.mammoth) return window.mammoth;
     await new Promise((resolve, reject) => {
       const s = document.createElement('script');
       s.src = 'https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js';
       s.onload = resolve;
       s.onerror = () => reject(new Error('Gagal memuat modul pembaca DOCX.'));
       document.head.appendChild(s);
     });
     return window.mammoth;
   },

   async importDocx(file) {
     try {
       this.showToast('Membaca berkas Word...', 'info');
       const mammoth = await this.loadMammoth();
       const buf = await file.arrayBuffer();
       const { value } = await mammoth.convertToHtml({ arrayBuffer: buf });
       if (!value || !value.trim()) return;

       const untouched = this.uploadForm.chapters.every(c => !(c.title || '').trim() && !(c.content || '').trim());
       const parts = value.split(/(?=<h1[^>]*>)/i).filter(s => s.trim());

       if (untouched && /<h1/i.test(value) && parts.length > 1) {
         // Pecah otomatis per Heading 1 menjadi bab-bab terpisah
         this.uploadForm.chapters = parts.map(p => {
           const m = p.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
           const title = m ? m[1].replace(/<[^>]+>/g, '').trim() : '';
           return { title, content: p.replace(/<h1[^>]*>[\s\S]*?<\/h1>/i, '').trim(), subchapters: [] };
         });
         this.showToast(`Naskah dipecah menjadi ${parts.length} bab otomatis.`, 'success');
       } else if (!(this.uploadForm.chapters[0].content || '').trim()) {
         this.uploadForm.chapters[0].content = value;
         this.showToast('Isi naskah Word dimasukkan ke Bab 1.', 'success');
       }
     } catch (err) {
       this.showToast('Gagal membaca DOCX: ' + err.message, 'error');
     }
   },

   getSanitizedContent(rawHtml) {
     rawHtml = this.normalizeChapterContent(rawHtml);
     if (!rawHtml) return '<p class="text-slate-400 italic">Tidak ada isi konten pada bab ini.</p>';
     if (typeof DOMPurify !== 'undefined') {
       return DOMPurify.sanitize(rawHtml, {
         ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'u', 's', 'del', 'ins', 'mark', 'small', 'sub', 'sup', 'a', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'dl', 'dt', 'dd', 'blockquote', 'code', 'pre', 'kbd', 'samp', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'img', 'br', 'hr', 'span', 'div', 'figure', 'figcaption', 'details', 'summary', 'section', 'article'],
         ALLOWED_ATTR: ['href', 'src', 'alt', 'title', 'class', 'style', 'target', 'rel', 'colspan', 'rowspan', 'scope'],
         ADD_ATTR: ['target'],
         FORBID_TAGS: ['script', 'style', 'iframe', 'object', 'embed', 'form'],
         FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover']
       });
     }
     return rawHtml;
   },

   getEmbedUrl(url, fileName = '') {
     if (!url) return '';
     if (/\.pdf$/i.test(fileName) || /\.pdf(?:$|[?#])/i.test(url)) return url;
     return `https://docs.google.com/gview?embedded=1&url=${encodeURIComponent(url)}`;
   },

   async deleteBook(book) {
     if (!this.currentUser || (book.userId !== this.currentUser.id && !this.isAdmin)) {
       this.showToast('Anda tidak memiliki izin untuk menghapus buku ini.', 'error');
       return;
     }

     if (!confirm(`Apakah Anda yakin ingin menghapus buku "${book.title}"?`)) {
       return;
     }

     if (this.supabaseClient) {
       try {
         const filesToRemove = [];
         const coverPath = this.extractStoragePath(book.coverUrl, SUPABASE_STORAGE_BUCKET);
         const filePath = this.extractStoragePath(book.fileUrl, SUPABASE_STORAGE_BUCKET);
         
         if (coverPath) filesToRemove.push(coverPath);
         if (filePath) filesToRemove.push(filePath);

         // Berkas di storage dihapus SETELAH baris buku berhasil dihapus (lihat di bawah)

         const { error, count } = await this.supabaseClient
           .from('books')
           .delete({ count: 'exact' })
           .eq('id', book.id);
         if (error) throw error;
         if (!count) throw new Error('Buku tidak terhapus (izin database menolak).');
         if (filesToRemove.length > 0) {
           const { error: storageErr } = await this.supabaseClient.storage
             .from(SUPABASE_STORAGE_BUCKET)
             .remove(filesToRemove);
           if (storageErr) console.warn('Berkas buku gagal dihapus dari penyimpanan:', storageErr.message);
         }
       } catch (err) {
         this.showToast('Gagal menghapus buku: ' + err.message, 'error');
         return;
       }
     }

     this.catalog = this.catalog.filter(b => b.id !== book.id);
     if (this.activeBook?.id === book.id) {
       this.closeReader();
     }
     this.showToast('Buku berhasil dihapus dari rak.', 'info');
   },

   openEditModal(book) {
     this.editForm = {
       originalBook: book,
       category: book.category || 'Teknologi & AI',
       contentType: book.contentType || 'Buku',
       id: book.id,
       title: book.title,
       author: book.author || '',
       authorBio: book.authorBio || '',
       authorPhoto: book.authorPhoto || '',
       authorLinks: book.authorLinks ? JSON.parse(JSON.stringify(book.authorLinks)) : { instagram: '', x: '', facebook: '', tiktok: '', linkedin: '', whatsapp: '', website: '' },
       authorPhotoFile: null,
       blurb: book.blurb,
       price: book.price || 0,
       external_link: book.external_link || '',
       publisher: book.publisher || '',
       publicationYear: book.publicationYear || '',
       isbn: book.isbn || '',
       sourceUrl: book.sourceUrl || '',
       rightsType: book.rightsType || '',
       rightsAccepted: Boolean(book.rightsConfirmedAt)
     };
     this.isEditModalOpen = true;
   },

   openAuthorSocialModal(target = 'upload') {
     this.socialModalTarget = target;
     const sourceLinks = target === 'upload' ? this.uploadForm.authorLinks : this.editForm.authorLinks;
     this.socialModalForm = {
       instagram: sourceLinks?.instagram || '',
       x: sourceLinks?.x || '',
       facebook: sourceLinks?.facebook || '',
       tiktok: sourceLinks?.tiktok || '',
       linkedin: sourceLinks?.linkedin || '',
       whatsapp: sourceLinks?.whatsapp || '',
       website: sourceLinks?.website || ''
     };
     this.isAuthorSocialModalOpen = true;
   },

   closeAuthorSocialModal() {
     this.isAuthorSocialModalOpen = false;
   },

   shareBook(book) {
     if (!book) return;
     this.shareBookData = book;
     this.shareCopywriting = `Temukan wawasan baru dari "${book.title}" karya ${book.author}.`;
     this.isLinkCopied = false;
     this.isCopywritingCopied = false;
     this.isShareModalOpen = true;
   },

   closeShareModal() {
     this.isShareModalOpen = false;
     this.shareBookData = null;
     this.isLinkCopied = false;
    this.isCopywritingCopied = false;
    this.shareCopywriting = '';
   },

   getShareBookLink(book) {
     if (!book) return window.location.href;
     const url = new URL(window.location.href);
     url.searchParams.set('book', book.id);
     return url.toString();
   },

   getShareUrl(platform) {
     if (!this.shareBookData) return '#';
     const book = this.shareBookData;
     const shareUrl = this.getShareBookLink(book);
     const text = this.shareCopywriting.trim() || `Baca "${book.title}" karya ${book.author} di Pustaka WebBook.`;
     
     switch (platform) {
       case 'whatsapp':
         return `https://wa.me/?text=${encodeURIComponent(`${text}\n\n${shareUrl}`)}`;
       case 'x':
         return `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`;
       case 'telegram':
         return `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(text)}`;
       case 'facebook':
         return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(text)}`;
       default:
         return '#';
     }
   },

   getShareMessage(book) {
     if (!book) return '';
     const text = this.shareCopywriting.trim() || `Baca "${book.title}" karya ${book.author} di Pustaka WebBook.`;
     return `${text}\n\n${this.getShareBookLink(book)}`;
   },

   async copyShareCopywriting(book) {
     const message = this.getShareMessage(book);
     try {
       await navigator.clipboard.writeText(message);
     } catch (e) {
       const temp = document.createElement('textarea');
       temp.value = message;
       document.body.appendChild(temp);
       temp.select();
       document.execCommand('copy');
       document.body.removeChild(temp);
     }
     this.isCopywritingCopied = true;
     setTimeout(() => { this.isCopywritingCopied = false; }, 2500);
   },

   async copyShareLink(book) {
     const link = this.getShareBookLink(book);
     try {
       await navigator.clipboard.writeText(link);
     } catch (e) {
       const temp = document.createElement('input');
       temp.value = link;
       document.body.appendChild(temp);
       temp.select();
       document.execCommand('copy');
       document.body.removeChild(temp);
     }
     this.isLinkCopied = true;
     setTimeout(() => { this.isLinkCopied = false; }, 2500);
   },

   async triggerNativeShare(book) {
     if (!book) return;
     const shareUrl = this.getShareBookLink(book);
     try {
       await navigator.share({
         title: book.title,
           text: this.shareCopywriting.trim() || `Baca "${book.title}" karya ${book.author} di Pustaka WebBook`,
         url: shareUrl
       });
     } catch (e) {
       console.log('Share native dibatalkan/tidak didukung:', e);
     }
   },

   saveAuthorSocialModal() {
     const cloned = JSON.parse(JSON.stringify(this.socialModalForm));
     if (this.socialModalTarget === 'upload') {
       this.uploadForm.authorLinks = cloned;
       if (this.currentUser) {
         this.saveAuthorProfileLocally({
           author: this.uploadForm.author ? this.uploadForm.author.trim() : '',
           authorBio: this.uploadForm.authorBio ? this.uploadForm.authorBio.trim() : '',
           authorPhoto: this.uploadForm.authorPhoto ? this.uploadForm.authorPhoto.trim() : '',
           authorLinks: cloned
         });
       }
     } else {
       this.editForm.authorLinks = cloned;
     }
     this.closeAuthorSocialModal();
   },

   hasAuthorLinks(links) {
     if (!links) return false;
     return Object.values(links).some(val => val && val.trim());
   },

   formatSocialUrl(value, prefix) {
     if (!value) return '#';
     const val = value.trim();
     if (/^javascript:/i.test(val) || /^data:/i.test(val)) return '#';
     return val.startsWith('http://') || val.startsWith('https://') ? val : prefix + val.replace(/^@/, '');
   },

   formatWhatsappUrl(wa) {
     if (!wa) return '#';
     const clean = wa.replace(/\D/g, '').replace(/^0/, '62');
     return `https://wa.me/${clean}`;
   },

   async editInFullForm() {
     const b = this.editForm.originalBook;
     if (!b) return;
     this.isEditingId = b.id;
     this.uploadForm = {
       title: b.title || '',
       author: b.author || '',
       authorBio: b.authorBio || '',
       authorPhoto: b.authorPhoto || '',
       authorLinks: b.authorLinks ? JSON.parse(JSON.stringify(b.authorLinks)) : { instagram: '', x: '', facebook: '', tiktok: '', linkedin: '', whatsapp: '', website: '' },
       authorPhotoFile: null,
       foreword: '',
       introduction: '',
       glossary: '',
       bibliography: '',
       category: b.category || 'Teknologi & AI',
       contentType: b.contentType || 'Buku',
       accessType: b.accessType || 'Gratis',
       price: b.price || 0,
       isPrivate: b.isPrivate ? 'true' : 'false',
       coverUrl: b.coverUrl || '',
       coverFile: null,
       external_link: b.external_link || '',
       blurb: b.blurb || '',
      publisher: b.publisher || '',
      publicationYear: b.publicationYear || '',
      isbn: b.isbn || '',
      sourceUrl: b.sourceUrl || '',
      rightsType: b.rightsType || '',
      rightsAccepted: Boolean(b.rightsConfirmedAt),
        chapters: b.chapters && b.chapters.length ? this.prepareChaptersForEditing(JSON.parse(JSON.stringify(b.chapters))) : [{ title: '', content: '', subchapters: [] }],
       file: null,
       fileName: b.fileName || '',
       fileSize: '',
       fileExtension: '',
       fileUrl: b.fileUrl || ''
     };
     this.closeEditModal();
     this.currentView = 'upload';
     window.scrollTo({ top: 0, behavior: 'smooth' });

     const isNumericId = /^\d+$/.test(String(b.id));
     const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(b.id));
     if (this.supabaseClient && (isNumericId || isUuid)) {
       try {
         const { data, error } = await this.supabaseClient
           .from('chapters')
           .select('id, title, content, chapter_order, is_preview')
           .eq('book_id', b.id)
           .order('chapter_order', { ascending: true });

         if (!error && data && data.length > 0) {
           this.uploadForm.chapters = this.prepareChaptersForEditing(data);
         }
       } catch (err) {
         console.error('Gagal mengambil bab sebelumnya:', err);
       }
     }
   },

   cancelEditMode() {
     this.isEditingId = null;
     this.clearFile();
     this.uploadForm.title = '';
     this.uploadForm.authorPhotoFile = null;
     this.loadAuthorProfile();
     this.uploadForm.foreword = '';
     this.uploadForm.introduction = '';
     this.uploadForm.glossary = '';
     this.uploadForm.bibliography = '';
     this.uploadForm.blurb = '';
    this.uploadForm.publisher = '';
    this.uploadForm.publicationYear = '';
    this.uploadForm.isbn = '';
    this.uploadForm.sourceUrl = '';
    this.uploadForm.rightsType = '';
    this.uploadForm.rightsAccepted = false;
     this.uploadForm.coverUrl = '';
     this.uploadForm.coverFile = null;
     this.uploadForm.external_link = '';
     this.uploadForm.fileUrl = '';
    this.uploadForm.chapters = [{ title: '', content: '', subchapters: [] }];
   },

   closeEditModal() {
     if (this.isUpdatingBook) return;
     this.isEditModalOpen = false;
     this.editForm.authorPhotoFile = null;
   },

   async updateBook() {
     if (!this.editForm.title.trim() || !this.editForm.author.trim()) return;
     if (!this.editForm.rightsAccepted || !this.editForm.rightsType) {
       this.showToast('Pilih dasar hak dan setujui pernyataan hak cipta sebelum menyimpan perubahan.', 'error');
       return;
     }
     this.isUpdatingBook = true;

     try {
       let uploadedPhotoUrl = this.editForm.authorPhoto;
       if (this.supabaseClient && this.editForm.authorPhotoFile) {
         const cleanPhotoName = this.editForm.authorPhotoFile.name.replace(/[^a-zA-Z0-9._-]/g, '_');
         const photoPath = `authors/${Date.now()}_${cleanPhotoName}`;
         const resUrl = await this.uploadToStorage(SUPABASE_STORAGE_BUCKET, photoPath, this.editForm.authorPhotoFile);
         if (resUrl) {
           uploadedPhotoUrl = resUrl;
         }
       }

       const oldAccess = this.editForm.originalBook?.accessType || 'Gratis';
       let calculatedAccess = oldAccess;
       if (this.isAdmin) {
         calculatedAccess = Number(this.editForm.price) > 0
           ? 'Berbayar'
           : (oldAccess === 'Berbayar' ? 'Gratis' : oldAccess);
       }
      const metadataPayload = this.getBookMetadataPayload(this.editForm);
       const payload = {
         title: this.editForm.title.trim(),
         author: this.editForm.author.trim(),
         author_bio: this.editForm.authorBio ? this.editForm.authorBio.trim() : null,
         author_links: this.editForm.authorLinks || null,
         author_photo: uploadedPhotoUrl ? uploadedPhotoUrl.trim() : null,
         blurb: this.editForm.blurb.trim(),
         content_type: this.editForm.contentType,
         category: this.editForm.category,
         access_type: calculatedAccess,
         price: this.isAdmin
           ? (Number(this.editForm.price) || 0)
           : (Number(this.editForm.originalBook?.price) || 0),
         external_link: this.editForm.external_link ? this.editForm.external_link.trim() : null,
         ...metadataPayload
       };

       if (this.supabaseClient) {
         let { error } = await this.supabaseClient
           .from('books')
           .update(payload)
           .eq('id', this.editForm.id)
           .select('id');

         if (error && (error.message?.includes('author_bio') || error.message?.includes('author_photo') || error.message?.includes('author_links'))) {
           delete payload.author_bio;
           delete payload.author_photo;
           delete payload.author_links;
           const retry = await this.supabaseClient
             .from('books')
             .update(payload)
             .eq('id', this.editForm.id)
             .select('id');
           error = retry.error;
         }

         if (error && (error.message?.includes('external_link') || error.details?.includes('external_link'))) {
           delete payload.external_link;
           const retry = await this.supabaseClient
             .from('books')
             .update(payload)
             .eq('id', this.editForm.id)
             .select('id');
           error = retry.error;
         }
          if (error && (error.message?.includes('content_type') || error.details?.includes('content_type'))) {
            delete payload.content_type;
            const retry = await this.supabaseClient
              .from('books')
              .update(payload)
              .eq('id', this.editForm.id)
              .select('id');
            error = retry.error;
          }
         if (error) throw error;
       }

       if (this.currentUser) {
         this.saveAuthorProfileLocally({
           author: payload.author,
           authorBio: payload.author_bio || '',
           authorPhoto: payload.author_photo || '',
           authorLinks: payload.author_links || {}
         });
       }

       const bookIndex = this.catalog.findIndex(b => b.id === this.editForm.id);
       const updatedBookFields = {
         title: payload.title,
         author: payload.author,
         authorBio: payload.author_bio,
         authorPhoto: payload.author_photo,
         authorLinks: payload.author_links,
         blurb: payload.blurb,
         category: payload.category,
         contentType: payload.content_type || this.editForm.contentType,
         price: payload.price,
         accessType: payload.access_type,
         external_link: payload.external_link,
         publisher: metadataPayload.publisher,
         publicationYear: metadataPayload.publication_year,
         isbn: metadataPayload.isbn,
         sourceUrl: metadataPayload.source_url,
         rightsType: metadataPayload.rights_type,
         rightsConfirmedAt: metadataPayload.rights_confirmed_at,
         rightsConfirmedBy: metadataPayload.rights_confirmed_by,
       };
       if (bookIndex !== -1) {
         Object.assign(this.catalog[bookIndex], updatedBookFields);
       }

       if (this.activeBook?.id === this.editForm.id) {
         Object.assign(this.activeBook, updatedBookFields);
       }

       this.closeEditModal();
       this.showToast('Informasi buku berhasil diperbarui.', 'success');
     } catch (err) {
       this.showToast('Gagal memperbarui buku: ' + err.message, 'error');
     } finally {
       this.isUpdatingBook = false;
     }
   },

   get paidBooks() {
     return this.catalog.filter(b => b.accessType === 'Berbayar');
   },

   openGrantModal() {
     this.grantEmail = '';
     this.grantBookId = '';
     this.grantResult = '';
     this.isGrantModalOpen = true;
   },

   closeGrantModal() {
     if (this.isGranting) return;
     this.isGrantModalOpen = false;
   },

   async grantAccess() {
     if (!this.isAdmin || !this.supabaseClient) return;
     const email = this.grantEmail.trim().toLowerCase();
     const bookId = Number(this.grantBookId);
     if (!email || !bookId) {
       this.grantResult = '❌ Isi email pembeli dan pilih bukunya dulu.';
       return;
     }
     this.isGranting = true;
     this.grantResult = '';
     try {
       const { data, error } = await this.supabaseClient.rpc('grant_book_access', { p_email: email, p_book_id: bookId });
       if (error) throw error;
       const book = this.catalog.find(b => String(b.id) === String(bookId));
       const title = book ? book.title : 'buku';
       if (data === 'OK') {
         this.grantResult = `✅ Akses "${title}" sudah diberikan ke ${email}.`;
         this.grantEmail = '';
       } else if (data === 'ALREADY') {
         this.grantResult = `ℹ️ ${email} sudah punya akses ke "${title}".`;
       } else if (data === 'EMAIL_NOT_FOUND') {
         this.grantResult = `❌ Email ${email} belum terdaftar. Minta pembeli daftar dulu di Pustaka WebBook.`;
       } else {
         this.grantResult = '⚠️ Respon tidak dikenal: ' + data;
       }
     } catch (err) {
       this.grantResult = '❌ Gagal: ' + (err.message || err);
     } finally {
       this.isGranting = false;
     }
   },

   resetFilters() {
     this.scopeFilter = 'all';
     this.searchQuery = '';
     this.selectedCategory = 'Semua';
     this.selectedContentType = 'Semua';
     this.selectedAccess = 'Semua';
     this.selectedAuthor = 'Semua Penulis';
     this.sortBy = 'newest';
     this.currentPage = 1;
   },

   goToCatalog() {
     if (this.isEditingId) this.cancelEditMode();
     this.closeReader();
     this.currentView = 'catalog';
   },

   handleBookClick(book) {
     this.openBook(book);
   },

   hasFullBookAccess(book = this.activeBook) {
     if (!book || book.accessType !== 'Berbayar') return true;
     return Boolean(
       this.currentUser && book.userId === this.currentUser.id
     ) || this.purchasedBookIds.map(String).includes(String(book.id));
   },

   canReadChapter(chapterIndex = 0) {
     if (this.hasFullBookAccess()) return true;
     if (chapterIndex > 0) return false;
     return !this.activeBook?.fileUrl && !this.activeBook?.file_url && !this.activeBook?.external_link;
   },

   startReading(chapterIndex = 0) {
     if (!this.canReadChapter(chapterIndex)) {
       this.openPaymentModal(this.activeBook);
       return;
     }
     this.stopTTS();

     // Jika buku memiliki file dokumen (PDF), samakan fungsi membuka ke Embedded Viewer
     const docUrl = this.activeBook?.fileUrl || this.activeBook?.file_url;
     if (docUrl) {
       if (!this.activeBook.fileUrl) this.activeBook.fileUrl = docUrl;
       this.readerTab = 'document';
       this.loadSignedUrlForActiveBook();
       window.scrollTo({ top: 0, behavior: 'smooth' });
       return;
     }

     const extUrl = this.activeBook?.external_link || this.activeBook?.externalLink;
     if (extUrl) {
       this.readerTab = 'external';
       window.scrollTo({ top: 0, behavior: 'smooth' });
       return;
     }

          this.currentChapterIndex = chapterIndex;
     this.readerTab = 'text';
     this.trackCurrentChapter();
     window.scrollTo({ top: 0, behavior: 'smooth' });
   },

   selectChapterFromDrawer(chapterIndex) {
     this.stopTTS();
     this.isTocDrawerOpen = false;
     this.startReading(chapterIndex);
   },

   canDownloadBook(book = this.activeBook) {
     if (!book || !book.fileUrl) return false;
     return this.hasFullBookAccess(book);
   },

   async getSignedFileUrl(book, expiresIn = 3600) {
     if (!this.supabaseClient || !book?.fileUrl) return book?.fileUrl || '';
     let path = this.extractStoragePath(book.fileUrl, SUPABASE_STORAGE_BUCKET);
     if (!path && !book.fileUrl.startsWith('http')) {
       path = book.fileUrl;
     }
     if (!path) return book.fileUrl;

     const { data, error } = await this.supabaseClient.storage
       .from(SUPABASE_STORAGE_BUCKET)
       .createSignedUrl(path, expiresIn);

     if (error) {
       console.error('Gagal membuat Signed URL:', error.message);
       return book.fileUrl;
     }
     return data?.signedUrl || book.fileUrl;
   },

   async loadSignedUrlForActiveBook() {
     if (!this.activeBook || !this.activeBook.fileUrl) return;
     if (!this.canDownloadBook(this.activeBook)) {
       this.activeBookSignedUrl = '';
       return;
     }
     this.isLoadingDocument = true;
     try {
       this.activeBookSignedUrl = await this.getSignedFileUrl(this.activeBook, 3600);
     } finally {
       this.isLoadingDocument = false;
     }
   },

   async downloadPDF(book = this.activeBook) {
     if (!this.canDownloadBook(book)) {
       this.openPaymentModal(book);
       return;
     }
     this.isDownloadingPdf = true;
     try {
       const downloadUrl = await this.getSignedFileUrl(book, 120);
       const response = await fetch(downloadUrl);
       if (!response.ok) throw new Error('Gagal mengunduh berkas PDF.');
       const existingPdfBytes = await response.arrayBuffer();

       let pdfBytesToDownload = existingPdfBytes;
     {
  const { PDFDocument, rgb, degrees } = await this.loadPdfLib();
         const pdfDoc = await PDFDocument.load(existingPdfBytes, { ignoreEncryption: true });
         const pages = pdfDoc.getPages();
         const userText = this.currentUser?.email || 'Pembaca Terverifikasi';
         const watermarkText = `Dilisensikan untuk ${userText}`;

         for (const page of pages) {
           const { width, height } = page.getSize();
           page.drawText(watermarkText, {
             x: width / 2 - 140,
             y: height / 2,
             size: 15,
             color: rgb(0.3, 0.3, 0.3),
             opacity: 0.25,
             rotate: degrees(45)
           });
         }
         pdfBytesToDownload = await pdfDoc.save();
       }

       const blob = new Blob([pdfBytesToDownload], { type: 'application/pdf' });
       const blobUrl = URL.createObjectURL(blob);
       const link = document.createElement('a');
       link.href = blobUrl;
       link.download = book.fileName || `${book.title}.pdf`;
       document.body.appendChild(link);
       link.click();
       document.body.removeChild(link);
       setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
     } catch (err) {
       this.showToast('Gagal mengunduh dokumen PDF: ' + err.message, 'error');
     } finally {
       this.isDownloadingPdf = false;
     }
   },

   async openBook(book) {
     this.stopTTS();
     this.activeBook = { ...book, chapters: book.chapters ? [...book.chapters] : [] };
     this.rememberReadBook(book);
          this.trackEvent('book_open', book);
     if (this.currentUser && book.accessType === 'Berbayar' && !this.hasFullBookAccess(book)) {
       await this.fetchUserPurchases();
     }
     this.activeBookSignedUrl = '';
     this.currentChapterIndex = 0;
     this.isEmbedFullscreen = false;
     this.readerTab = book.external_link ? 'external' : 'overview';

     const isNumericId = /^\d+$/.test(String(book.id));
     const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(book.id));

     if (this.supabaseClient && (isNumericId || isUuid)) {
       this.isLoadingChapters = true;
       try {
         const canAccessFull = this.hasFullBookAccess(book);

         const { data, error } = await this.supabaseClient
           .from('chapters')
           .select('id, title, content, chapter_order, is_preview')
           .eq('book_id', book.id)
           .order('chapter_order', { ascending: true });

         if (!error && data && data.length > 0) {
           this.activeBook.chapters = data.map((ch, idx) => {
             const isAllowed = canAccessFull || ch.is_preview || idx === 0;
             return {
               ...ch,
               content: isAllowed ? (ch.content || '') : '<p class="text-amber-600 dark:text-amber-400 font-semibold p-4 border border-amber-300 dark:border-amber-700 rounded-xl bg-amber-50 dark:bg-amber-950/30 text-center">🔒 Bab ini terkunci. Silakan buka akses penuh buku untuk membaca isi materi.</p>'
             };
           });
         }
       } catch (err) {
         console.error('Gagal memuat bab:', err);
       } finally {
         this.isLoadingChapters = false;
       }
     }
     if (this.canDownloadBook(this.activeBook)) {
       this.loadSignedUrlForActiveBook();
     }
     window.scrollTo({ top: 0, behavior: 'smooth' });
   },

   closeReader() {
     this.pendingPurchaseBook = null;
     this.stopTTS();
     this.isTocDrawerOpen = false;
     this.isEmbedFullscreen = false;
     this.readerTab = 'overview';
     this.activeBook = null;
   },

   async resumePendingPurchase() {
     const book = this.pendingPurchaseBook;
     if (!book || !this.currentUser) return;
     this.pendingPurchaseBook = null;
     await this.fetchUserPurchases();
     if (this.purchasedBookIds.map(String).includes(String(book.id))) {
       this.showToast('Anda sudah punya akses ke buku ini. Selamat membaca!', 'success');
       if (this.activeBook && String(this.activeBook.id) === String(book.id)) this.loadSignedUrlForActiveBook();
       return;
     }
     this.openPaymentModal(book);
   },

   openPaymentModal(book) {
     if (!book) return;
     // Belum login: buka jendela login di tempat, ingat buku yang mau dibeli
     if (!this.currentUser) {
       this.pendingPurchaseBook = book;
       window.dispatchEvent(new CustomEvent('open-login'));
       this.showToast('Masuk atau daftar dulu. Setelah itu Anda langsung lanjut ke pembayaran.', 'info');
       return;
     }
     this.checkoutBook = book;
     this.selectedPaymentMethod = 'qris';
     this.isProcessingPayment = false;
     this.isPaymentModalOpen = true;
   },

   closePaymentModal() {
     if (this.isProcessingPayment) return;
     this.isPaymentModalOpen = false;
     this.checkoutBook = null;
   },

   async processPayment() {
     this.isProcessingPayment = true;

     const selectedMethodObj = this.paymentMethods.find(m => m.id === this.selectedPaymentMethod);
     const methodName = selectedMethodObj ? selectedMethodObj.name : 'Transfer Manual';
     const userEmail = this.currentUser?.email || 'Tamu / Belum Login';
     const formattedPrice = this.formatCurrency(this.checkoutBook?.price);
     const invoiceId = 'WB-' + Date.now().toString(36).toUpperCase();

     const waText = `Halo Admin Pustaka WebBook,\n\nSaya ingin mengonfirmasi pesanan buku:\n🧾 *No. Invoice*: ${invoiceId}\n📖 *Judul*: ${this.checkoutBook?.title}\n✍️ *Penulis*: ${this.checkoutBook?.author}\n💰 *Harga*: ${formattedPrice}\n💳 *Metode*: ${methodName}\n👤 *Akun*: ${userEmail}\n\nMohon petunjuk rekening/QRIS pembayaran dan aktivasi akses buku saya. Terima kasih!`;
     const waUrl = `https://wa.me/${this.adminWaNumber}?text=${encodeURIComponent(waText)}`;

     if (!this.currentUser || !this.checkoutBook) {
       const pendingBook = this.checkoutBook;
       if (pendingBook) {
         this.isProcessingPayment = false;
         this.isPaymentModalOpen = false;
         this.openPaymentModal(pendingBook);
         return;
       }
       this.showToast('Silakan masuk sebelum mengajukan pembelian buku.', 'error');
       this.isProcessingPayment = false;
       return;
     }

     window.open(waUrl, '_blank', 'noopener,noreferrer');
     this.isProcessingPayment = false;
     this.isPaymentModalOpen = false;
     this.checkoutBook = null;
     this.showToast('Permintaan dikirim. Akses buku aktif setelah pembayaran diverifikasi admin.', 'info');
   },

   get isEditingDraft() {
     return Boolean(this.isEditingId && this.catalog.find(b => b.id === this.isEditingId)?.isDraft);
   },

   formatDate(d) {
     if (!d) return '';
     const s = String(d);
     const dt = new Date(s.length <= 10 ? s + 'T00:00:00' : s);
     if (isNaN(dt)) return '';
     return dt.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
   },

   isNewBook(book) {
     if (!book || book.isDraft || !book.createdAt) return false;
     const dt = new Date(book.createdAt + 'T00:00:00');
     return !isNaN(dt) && (Date.now() - dt.getTime()) < 30 * 24 * 60 * 60 * 1000;
   },

   formatCurrency(amount) {
     if (!amount || isNaN(amount)) return 'Rp 0';
     return 'Rp ' + Number(amount).toLocaleString('id-ID');
   },
      // ===== Pencatatan pembaca =====
   getReaderSessionId() {
     try {
       let id = localStorage.getItem('wb_sid');
       if (!id) {
         id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2);
         localStorage.setItem('wb_sid', id);
       }
       return id;
     } catch (e) {
       return 'anon-' + Math.random().toString(36).slice(2);
     }
   },

   async trackEvent(type, book, chapterTitle = null) {
     if (!this.supabaseClient || !book) return;
     // Pembacaan oleh penulis sendiri tidak dihitung
     if (this.currentUser && book.userId === this.currentUser.id) return;
     const bookId = Number(book.id);
     if (!Number.isFinite(bookId)) return;

     // Hindari hitungan ganda: 1 kejadian yang sama per 30 menit per browser
     const key = `wb_ev_${type}_${bookId}_${chapterTitle || ''}`;
     try {
       const last = Number(sessionStorage.getItem(key) || 0);
       if (Date.now() - last < 30 * 60 * 1000) return;
       sessionStorage.setItem(key, String(Date.now()));
     } catch (e) {}

     try {
      const { error } = await this.supabaseClient.from('reading_events').insert({
         book_id: bookId,
         chapter_title: chapterTitle,
         session_id: this.getReaderSessionId(),
         event_type: type,
         user_id: this.currentUser?.id || null
       });
      if (!error && this.currentUser) this.rememberReadBook(book);
     } catch (e) {
       console.warn('Gagal mencatat kunjungan:', e);
     }
   },

   trackCurrentChapter() {
     const ch = this.activeBook?.chapters?.[this.currentChapterIndex];
     if (!ch || this.readerTab !== 'text') return;
     if ((ch.content || '').includes('Bab ini terkunci')) return; // bab terkunci tidak dihitung
     this.trackEvent('chapter_read', this.activeBook, this.getChapterDisplayTitle(ch));
   },

   // ===== Dasbor Penulis =====
   async openDashboard() {
     this.isDashboardOpen = true;
     await this.loadDashboard();
   },

   closeDashboard() {
     this.isDashboardOpen = false;
   },

   async loadDashboard() {
     if (!this.supabaseClient || !this.currentUser) return;
     this.dashboardLoading = true;
     this.dashboardError = '';
     try {
       const { data, error } = await this.supabaseClient.rpc('author_dashboard_stats');
       if (error) throw error;
       this.dashboardData = data || { books: [] };
     } catch (err) {
       this.dashboardError = 'Gagal memuat statistik: ' + (err.message || err);
     } finally {
       this.dashboardLoading = false;
     }
   },

   get dashboardTotals() {
     const books = this.dashboardData?.books || [];
     return {
       books: books.length,
       readers: books.reduce((s, b) => s + (b.readers || 0), 0),
       purchases: books.reduce((s, b) => s + (b.purchases || 0), 0)
     };
   },

   get dashboardTopChapter() {
     let best = null;
     (this.dashboardData?.books || []).forEach(b => {
       const top = b.top_chapters?.[0];
       if (top && (!best || top.reads > best.reads)) best = { title: top.title, reads: top.reads, book: b.title };
     });
     return best;
   },
   openLegal(page = 'about') {
     this.legalPage = page;
     this.isLegalModalOpen = true;
     this.$nextTick(() => { if (this.$refs.legalBody) this.$refs.legalBody.scrollTop = 0; });
   },

   closeLegal() {
     this.isLegalModalOpen = false;
   },

   openDonateModal() {
     this.donateAmount = 0;
     this.isDonateAccountCopied = false;
     this.isDonateModalOpen = true;
   },

   closeDonateModal() {
     this.isDonateModalOpen = false;
   },

   async copyDonateNumber() {
     const number = this.donateAccount.number;
     try {
       await navigator.clipboard.writeText(number);
     } catch (e) {
       const temp = document.createElement('input');
       temp.value = number;
       document.body.appendChild(temp);
       temp.select();
       document.execCommand('copy');
       document.body.removeChild(temp);
     }
     this.isDonateAccountCopied = true;
     setTimeout(() => { this.isDonateAccountCopied = false; }, 2500);
   },

   confirmDonation() {
     const nominal = Number(this.donateAmount) > 0
       ? this.formatCurrency(this.donateAmount)
       : '(sebutkan nominal)';
     const userEmail = this.currentUser?.email || 'Tamu / Belum Login';
     const waText = `Halo Yana Royana,\n\nSaya sudah melakukan donasi untuk Pustaka WebBook:\n💰 *Nominal*: ${nominal}\n💳 *Via*: DANA ke ${this.donateAccount.number} a.n. ${this.donateAccount.name}\n👤 *Akun*: ${userEmail}\n\nBerikut saya lampirkan bukti transfernya. Terima kasih!`;
     window.open(`https://wa.me/${this.donateAccount.number.replace(/^0/, '62')}?text=${encodeURIComponent(waText)}`, '_blank', 'noopener,noreferrer');
     this.closeDonateModal();
     this.showToast('Terima kasih atas dukungan Anda! Silakan kirim bukti transfer via WhatsApp.', 'success');
   },
   increaseFontSize() {
     if (this.readerFontSize < 24) {
       this.readerFontSize += 2;
       localStorage.setItem('readerFontSize', this.readerFontSize);
     }
   },

   decreaseFontSize() {
     if (this.readerFontSize > 12) {
       this.readerFontSize -= 2;
       localStorage.setItem('readerFontSize', this.readerFontSize);
     }
   },

   getReadingTime(content) {
     if (!content) return '1 mnt baca';
     const text = content.replace(/<[^>]*>/g, '').trim();
     const words = text ? text.split(/\s+/).length : 0;
     const minutes = Math.max(1, Math.ceil(words / 180));
     return `~${minutes} mnt baca`;
   },

   nextChapter() {
     if (this.activeBook && this.currentChapterIndex < this.activeBook.chapters.length - 1) {
       if (!this.canReadChapter(this.currentChapterIndex + 1)) {
         this.openPaymentModal(this.activeBook);
         return;
       }
       this.stopTTS();
       this.currentChapterIndex++;
       this.trackCurrentChapter();
       window.scrollTo({ top: 0, behavior: 'smooth' });
     }
   },

   prevChapter() {
     if (this.currentChapterIndex > 0) {
       this.stopTTS();
       this.currentChapterIndex--;
       this.trackCurrentChapter();
       window.scrollTo({ top: 0, behavior: 'smooth' });
     }
   },

   toggleTTS() {
     if (this.isSpeaking) {
       this.stopTTS();
     } else {
       this.startTTS();
     }
   },

   createTTSChunks(text, maxLength = 220) {
     const chunks = [];
     let currentChunk = '';
     const words = text.trim().split(/\s+/);
     words.forEach(word => {
       let part = word;
       while (part.length > maxLength) {
         if (currentChunk) {
           chunks.push(currentChunk);
           currentChunk = '';
         }
         chunks.push(part.slice(0, maxLength));
         part = part.slice(maxLength);
       }

       if (!part) return;
       if (currentChunk && currentChunk.length + part.length + 1 > maxLength) {
         chunks.push(currentChunk);
         currentChunk = '';
       }
       currentChunk = currentChunk ? `${currentChunk} ${part}` : part;
     });

     if (currentChunk) chunks.push(currentChunk);
     return chunks;
   },

   startTTS() {
     if (!('speechSynthesis' in window) || !window.speechSynthesis) {
       this.showToast('Browser Anda belum mendukung fitur Text-to-Speech.', 'error');
       return;
     }

     this.stopTTS();

     const currentChapter = this.activeBook?.chapters?.[this.currentChapterIndex];
     const rawHtml = currentChapter ? this.getSanitizedContent(currentChapter.content) : '';
     const tempDiv = document.createElement('div');
     tempDiv.innerHTML = rawHtml;
     const textToRead = (tempDiv.textContent || '').replace(/\s+/g, ' ').trim();

     if (!textToRead) {
       this.showToast('Tidak ada materi teks pada bab ini untuk dibacakan.', 'info');
       return;
     }

     const chunks = this.createTTSChunks(textToRead);
     const sessionId = this.ttsSessionId;
     let chunkIndex = 0;
     this.synth = window.speechSynthesis;
     this.isSpeaking = true;

     const speakNextChunk = () => {
       if (sessionId !== this.ttsSessionId) return;
       if (chunkIndex >= chunks.length) {
         this.isSpeaking = false;
         return;
       }

       const utterance = new SpeechSynthesisUtterance(chunks[chunkIndex++]);
       utterance.lang = 'id-ID';
       utterance.rate = 0.95;
       utterance.onend = speakNextChunk;
       utterance.onerror = event => {
         if (sessionId !== this.ttsSessionId) return;
         console.warn('Speech synthesis error:', event);
         this.isSpeaking = false;
         if (!['canceled', 'interrupted'].includes(event.error)) {
           this.showToast('Audio gagal diputar. Periksa dukungan suara di browser Anda.', 'error');
         }
       };

       try {
         this.synth.speak(utterance);
       } catch (error) {
         console.warn('Speech synthesis error:', error);
         this.isSpeaking = false;
         this.showToast('Audio gagal diputar. Periksa dukungan suara di browser Anda.', 'error');
       }
     };

     speakNextChunk();
   },

   async loadPdfLib() {
  if (window.PDFLib) return window.PDFLib;
  await new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/pdf-lib@1.17.9/dist/pdf-lib.min.js';
    s.onload = resolve;
    s.onerror = () => reject(new Error('Gagal memuat modul watermark PDF.'));
    document.head.appendChild(s);
  });
  return window.PDFLib;
},

   stopTTS() {
     this.ttsSessionId++;
     if (window.speechSynthesis) {
       window.speechSynthesis.cancel();
     }
     this.isSpeaking = false;
   }
 };
}

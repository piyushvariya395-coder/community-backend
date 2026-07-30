class UploadService {
  processUpload(file, files, entity) {
    if (!file && (!files || files.length === 0)) {
      throw new Error('No file uploaded');
    }

    let folder = 'misc';
    if (entity === 'member') folder = 'members';
    else if (entity === 'business') folder = 'businesses';
    else if (entity === 'blogs' || entity === 'blog') folder = 'blogs';

    if (file) {
      return { url: `/uploads/${folder}/${file.filename}` };
    }

    if (files) {
      const urls = files.map(f => `/uploads/${folder}/${f.filename}`);
      return { urls };
    }
  }
}

module.exports = new UploadService();

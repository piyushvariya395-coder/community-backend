class UploadService {
  processUpload(file, files, entity) {
    if (!file && (!files || files.length === 0)) {
      throw new Error('No file uploaded');
    }

    const folder = entity === 'member' ? 'members' : entity === 'business' ? 'businesses' : 'misc';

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

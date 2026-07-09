// Local image storage utility for campaigns
// In a production app, this would integrate with IPFS, AWS S3, or similar

class ImageStorage {
  constructor() {
    this.storageKey = 'chainraise_campaign_images';
    this.loadImages();
  }

  // Load images from localStorage
  loadImages() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      this.images = stored ? JSON.parse(stored) : {};
    } catch (error) {
      console.error('Error loading images from storage:', error);
      this.images = {};
    }
  }

  // Save images to localStorage
  saveImages() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.images));
    } catch (error) {
      console.error('Error saving images to storage:', error);
    }
  }

  // Store images for a campaign
  storeCampaignImages(campaignId, imageFiles) {
    const imageData = imageFiles.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      type: file.type,
      lastModified: file.lastModified,
      // Store as base64 for local storage (not recommended for production)
      data: this.fileToBase64(file)
    }));

    this.images[campaignId] = imageData;
    this.saveImages();
    return imageData;
  }

  // Get images for a campaign
  getCampaignImages(campaignId) {
    return this.images[campaignId] || [];
  }

  // Remove images for a campaign
  removeCampaignImages(campaignId) {
    delete this.images[campaignId];
    this.saveImages();
  }

  // Convert file to base64 (for local storage demo)
  fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
    });
  }

  // Get image URL for display
  getImageUrl(campaignId, imageIndex = 0) {
    const campaignImages = this.getCampaignImages(campaignId);
    if (campaignImages.length > 0 && campaignImages[imageIndex]) {
      return campaignImages[imageIndex].data;
    }
    // Return placeholder if no images
    return this.getPlaceholderImage();
  }

  // Get placeholder image
  getPlaceholderImage() {
    return 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop';
  }

  // Validate image file
  validateImage(file) {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!validTypes.includes(file.type)) {
      throw new Error('Invalid file type. Please upload JPG, PNG, or GIF files only.');
    }

    if (file.size > maxSize) {
      throw new Error('File size too large. Please upload files smaller than 5MB.');
    }

    return true;
  }

  // Get storage statistics
  getStorageStats() {
    const totalCampaigns = Object.keys(this.images).length;
    const totalImages = Object.values(this.images).reduce((sum, images) => sum + images.length, 0);
    const totalSize = Object.values(this.images).reduce((sum, images) => {
      return sum + images.reduce((imgSum, img) => imgSum + (img.size || 0), 0);
    }, 0);

    return {
      totalCampaigns,
      totalImages,
      totalSize: this.formatBytes(totalSize)
    };
  }

  // Format bytes to human readable format
  formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  // Clear all stored images
  clearAllImages() {
    this.images = {};
    this.saveImages();
  }
}

// Create singleton instance
const imageStorage = new ImageStorage();

export default imageStorage;

export default {
  set(key, data) {
    try {
      uni.setStorageSync(key, data);
    } catch (e) {
      // error
    }
  },
  get(key) {
    try {
      const value = uni.getStorageSync(key);
      if (value) {
        return value
      }
      else {
        return null
      }
    } catch (e) {
      // error
      return null
    }
  },
  del(key) {
    try {
      uni.removeStorageSync(key);
    } catch (e) {
      // error
      return null
    }
  }
}
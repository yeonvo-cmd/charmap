/**
 * CharMap Data Loader
 * JSON 데이터 로딩 및 캐싱
 */
const DataLoader = {
  cache: {},

  async load(dataName) {
    if (this.cache[dataName]) return this.cache[dataName];
    try {
      const res = await fetch(`data/${dataName}.json`);
      if (!res.ok) throw new Error(`Failed to load ${dataName}`);
      const data = await res.json();
      this.cache[dataName] = data;
      return data;
    } catch (err) {
      console.error(`[DataLoader] Error loading ${dataName}:`, err);
      return [];
    }
  },

  async loadMultiple(names) {
    const results = {};
    await Promise.all(
      names.map(async (name) => {
        results[name] = await this.load(name);
      })
    );
    return results;
  }
};

import { Storage } from "@plasmohq/storage"

export const storage = new Storage({
  area: "local"
})

export const getFromChromeStorage = async <T>(
  key: string
): Promise<T | null> => {
  try {
    const result = await storage.get(key)
    return result[key] || null
  } catch (error) {
    console.warn(`Failed to get chrome storage key "${key}":`, error)
    return null
  }
}

export const setToChromeStorage = async <T>(
  key: string,
  value: T
): Promise<void> => {
  try {
    await storage.set(key, value)
  } catch (error) {
    console.warn(`Failed to set chrome storage key "${key}":`, error)
  }
}

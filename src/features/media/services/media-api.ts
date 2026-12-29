import API_PATHS from "@/constants/apiPaths"
import type { MediaFolder, MediaObject } from "@/features/media/types/media"
import httpService from "@/services/httpService"

export async function uploadMedia(
  file: File,
  folder: MediaFolder = "misc"
): Promise<MediaObject> {
  const body = new FormData()
  body.append("file", file)
  body.append("folder", folder)
  const { data } = await httpService.post<MediaObject>(API_PATHS.media.upload, body)
  return data
}

export async function deleteMedia(key: string): Promise<void> {
  await httpService.delete(API_PATHS.media.root, { data: { key } })
}

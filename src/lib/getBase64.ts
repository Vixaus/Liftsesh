import { getPlaiceholder } from "plaiceholder"

export const getBase64 = async (imageUrl: string) => {
   try {
      const { base64 } = await fetch(imageUrl).then(async res => getPlaiceholder(Buffer.from(await res.arrayBuffer())))
      return base64
   }
   catch (error) {
      console.error(error)
   }
}
/** Imagens realistas (nome com "-hd-") têm fundo de estúdio e preenchem a moldura; a FLV é em pé, então fica inteira. */
export const preencheMoldura = (src?: string) =>
  !!src && src.includes("-hd-") && !src.includes("/flv-4p/");

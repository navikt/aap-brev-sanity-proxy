import { Brevtype } from './brevtype.js';
import { MalQuery } from './sanity/brevmalQuery';
import { client } from './sanity/client';
import { Språk } from './språk.js';

// Ny brevmodell
export async function hentBrevmal(brevtype: Brevtype, språk: Språk) {
  const malId = brevtypeTilSanityId(brevtype);

  return client.fetch(MalQuery, { id: malId, lang: språk.toLowerCase() });
}

const brevtypeTilSanityId = (brevtype: Brevtype) => {
  switch (brevtype) {
    case Brevtype.VEDTAK_11_18:
      return 'ae37f07d-70d2-4c89-8cb7-e868540a9079';
    case Brevtype.VEDTAK_11_18_OPPHØR_FULL_UFØR:
      return 'f0af3bf5-0a3c-47a2-affb-94b2b544c710';
    case Brevtype.INNVILGELSE:
      return '6b229785-4514-4506-8988-8ac81af51503';
    case Brevtype.AVSLAG:
      return '40a9777b-b6fc-43b1-aec9-aa5d3357db7a';
    case Brevtype.AVSLAG_11_5:
      return 'a24e1610-0d1e-4048-b485-de49d120f004';
    case Brevtype.AVSLAG_UNDER_17_AAR_9_MAANEDER:
      return 'b8b0d045-fdef-4561-999e-3cee4c93633a';
    case Brevtype.AVSLAG_11_27:
      return '3a41adcf-4767-45bb-9a33-78f8dd6e75a5';
    case Brevtype.STANS_AV_YTELSE:
      return '0e92d26d-0864-4241-9254-959559368d89';
    case Brevtype.VEDTAK_ENDRING_DODSFALL:
      return 'f6899080-5810-427c-87d8-43a909455347';
    case Brevtype.KLAGE_OPPRETTHOLDELSE:
      return '50112cec-dece-4dae-852a-efe605772ad4';
    case Brevtype.FORVALTNINGSMELDING:
      return 'bed17e63-6857-4da8-b923-e756d28a25ca';
    case Brevtype.FORVALTNINGSMELDING_KANT_I_KANT:
      return '39935b4a-a725-40e9-bfb2-892df37521e8';
    case Brevtype.UTENLANDSOPPHOLD_AVSLAG:
      return '1ec72be3-4cf6-46ab-af9f-33366ec7de9c';
    case Brevtype.UTENLANDSOPPHOLD_INNVILGELSE:
      return '112db0a9-9015-40aa-a305-8ac7ffaa1492';
    case Brevtype.UTENLANDSOPPHOLD_DELVIS_INNVILGELSE:
      return '443f54d0-7695-4b5c-818a-bccb436d5440';
    case Brevtype.UTENLANDSOPPHOLD_ENDRET_INNVILGELSE:
      return 'b3ae27d5-f4e3-41c8-9b54-ac00c290a4c7';
    case Brevtype.UTENLANDSOPPHOLD_ENDRET_AVSLAG:
      return '0d1262e7-0f7e-4d35-b86f-0ee31d3efa28';
    default:
      throw new Error(`Mangler mapping fra brevtype ${brevtype} til id`);
  }
};

export interface SaveCodec<TSaveData> {
  encode(data: TSaveData): string | Uint8Array;
  decode(payload: string | Uint8Array): TSaveData;
}

export class JsonSaveCodec<TSaveData> implements SaveCodec<TSaveData> {
  encode(data: TSaveData): string {
    return JSON.stringify(data);
  }

  decode(payload: string | Uint8Array): TSaveData {
    const text = typeof payload === "string" ? payload : new TextDecoder().decode(payload);
    return JSON.parse(text) as TSaveData;
  }
}

import { get, post, request } from "../utils/request";

/** 魔盒通关英雄列表（按次数降序） */
export const getMoheList = () => get("/mohe/list");

/** 单个英雄通关图 */
export const getMoheImages = (params: { id?: number; heroKey?: string }) =>
  get("/mohe/images", params);

/** 手动同步 hero → mohe */
export const syncMohe = () => post("/mohe/sync");

/** 上传通关阵容图 */
export const uploadMoheImage = (payload: {
  file: File;
  name: string;
  moheId?: number;
  heroKey?: string;
}) => {
  const form = new FormData();
  form.append("file", payload.file);
  form.append("name", payload.name);
  if (payload.moheId) form.append("moheId", String(payload.moheId));
  if (payload.heroKey) form.append("heroKey", payload.heroKey);
  return request({
    url: "/mohe/upload",
    method: "post",
    data: form,
    headers: { "Content-Type": "multipart/form-data" },
    timeout: 120000
  });
};

/** 删除通关阵容图 */
export const deleteMoheImage = (id: number) => post("/mohe/delete", { id });

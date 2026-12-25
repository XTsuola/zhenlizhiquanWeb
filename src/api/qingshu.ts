import { get, post } from "../utils/request";

/** 获取游戏数据 */
export const getGameMap = () => get("/qingshu/getMap");

/** 修改玩家名称 */
export const loginAndUpdateName = (data: any) => post("/qingshu/updateUsername", data);

import type { Task } from "../interfaces";

export const createIdFromTaskArray = (array: Task[]): number => {
    return array.length > 0 ? array[array.length - 1].id + 1 : 1;
};

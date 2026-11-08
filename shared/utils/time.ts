export const getCurrentUnixTimestampInSeconds = () => Math.floor(Date.now() / 1000);
export const unixTimestampSecondsToDate = (timestamp: number) => new Date(timestamp * 1000);
export const dateToUnixTimestampSeconds = (date: Date) => Math.floor(date.valueOf() / 1000);

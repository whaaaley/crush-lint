export const later = (result: Promise<number>, isLoud: boolean): Promise<string> => result.then((item) => (isLoud ? `${item}!` : `${item}`))

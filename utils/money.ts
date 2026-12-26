export const toCents = (text:string) => Math.round(Number(text.replace(/[^0-9.]/g,''))*100);
export const formatPrice = (cents:number): string=> `$${(cents/100).toFixed(2)}`;
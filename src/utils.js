
// 044-27444040 -> tel:+914427444040
export const telHref = (phone) => 'tel:+91' + phone.replace(/\D/g, '').replace(/^0/, '')

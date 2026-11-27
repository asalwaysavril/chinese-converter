export const CURRENCY_NAMES: Record<string, string> = {
  CNY: 'Chinese Yuan (RMB)', USD: 'US Dollar', EUR: 'Euro', GBP: 'British Pound',
  ZAR: 'South African Rand', ZWG: 'Zimbabwe Gold', SGD: 'Singapore Dollar',
  HKD: 'Hong Kong Dollar', TWD: 'New Taiwan Dollar', JPY: 'Japanese Yen',
  KRW: 'South Korean Won', AUD: 'Australian Dollar', CAD: 'Canadian Dollar',
  NZD: 'New Zealand Dollar', CHF: 'Swiss Franc', INR: 'Indian Rupee',
  RUB: 'Russian Ruble', BRL: 'Brazilian Real', MXN: 'Mexican Peso',
  AED: 'UAE Dirham', SAR: 'Saudi Riyal', TRY: 'Turkish Lira',
  THB: 'Thai Baht', MYR: 'Malaysian Ringgit', IDR: 'Indonesian Rupiah',
  VND: 'Vietnamese Dong', PHP: 'Philippine Peso', KZT: 'Kazakhstani Tenge',
  NGN: 'Nigerian Naira', KES: 'Kenyan Shilling', GHS: 'Ghanaian Cedi',
  EGP: 'Egyptian Pound', ETB: 'Ethiopian Birr', BWP: 'Botswana Pula',
  ZMW: 'Zambian Kwacha', MZN: 'Mozambican Metical', TZS: 'Tanzanian Shilling',
  UGX: 'Ugandan Shilling', NAD: 'Namibian Dollar', MAD: 'Moroccan Dirham',
  SEK: 'Swedish Krona', NOK: 'Norwegian Krone', DKK: 'Danish Krone',
  PLN: 'Polish Zloty', CZK: 'Czech Koruna', HUF: 'Hungarian Forint',
  ILS: 'Israeli Shekel', PKR: 'Pakistani Rupee', BDT: 'Bangladeshi Taka',
  LKR: 'Sri Lankan Rupee', MNT: 'Mongolian Tugrik', ARS: 'Argentine Peso',
  CLP: 'Chilean Peso', COP: 'Colombian Peso',
};

export const nameOf = (code: string) => CURRENCY_NAMES[code] ?? '';
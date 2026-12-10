import { ThemeAccentId, ThemeSoftness } from '../types/app';

export interface ThemePalette {
  id: ThemeAccentId;
  name: string;
  swatchNormal: string;
  swatchSoft: string;
  normal: {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    900: string;
    950: string;
    shadowRgba: string;
  };
  soft: {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    900: string;
    950: string;
    shadowRgba: string;
  };
}

export const THEME_ACCENT_PALETTES: ThemePalette[] = [
  {
    id: 'lime',
    name: 'Lime Fresh',
    swatchNormal: '#9CE23F',
    swatchSoft: '#C5F285',
    normal: {
      50: '#F8FCF0',
      100: '#ECF8D8',
      200: '#B5EE5C',
      300: '#9CE23F',
      400: '#8ED134',
      500: '#7BC422',
      600: '#5F9914',
      700: '#4E840E',
      900: '#1E2D10',
      950: '#172013',
      shadowRgba: 'rgba(142, 209, 52, 0.34)',
    },
    soft: {
      50: '#FAFDF5',
      100: '#F2FAE4',
      200: '#D6F6A3',
      300: '#C5F285',
      400: '#B2E66A',
      500: '#9CD84C',
      600: '#6EA826',
      700: '#56871A',
      900: '#212E16',
      950: '#192214',
      shadowRgba: 'rgba(178, 230, 106, 0.28)',
    },
  },
  {
    id: 'mint',
    name: 'Soft Mint',
    swatchNormal: '#6EE7B7',
    swatchSoft: '#A7F3D0',
    normal: {
      50: '#F2FDF8',
      100: '#DCFCEB',
      200: '#99F6CC',
      300: '#6EE7B7',
      400: '#4ADEA3',
      500: '#28C78A',
      600: '#109C68',
      700: '#0D7D53',
      900: '#122E24',
      950: '#10211B',
      shadowRgba: 'rgba(74, 222, 163, 0.32)',
    },
    soft: {
      50: '#F6FEFA',
      100: '#E8FDF2',
      200: '#C4F9DF',
      300: '#A7F3D0',
      400: '#8CEBC0',
      500: '#69DBA8',
      600: '#2FA677',
      700: '#20825B',
      900: '#163026',
      950: '#12231D',
      shadowRgba: 'rgba(140, 235, 192, 0.28)',
    },
  },
  {
    id: 'sky',
    name: 'Sky Mist',
    swatchNormal: '#7DD3FC',
    swatchSoft: '#BAE6FD',
    normal: {
      50: '#F2FAFF',
      100: '#E0F2FE',
      200: '#A5E1FE',
      300: '#7DD3FC',
      400: '#54C0FA',
      500: '#35A7EA',
      600: '#177EC2',
      700: '#12649B',
      900: '#112838',
      950: '#0F1D28',
      shadowRgba: 'rgba(84, 192, 250, 0.32)',
    },
    soft: {
      50: '#F6FBFF',
      100: '#EAF6FE',
      200: '#CBEBFD',
      300: '#BAE6FD',
      400: '#9AD8FA',
      500: '#74C4F4',
      600: '#338EC9',
      700: '#2371A4',
      900: '#162C3A',
      950: '#12202B',
      shadowRgba: 'rgba(154, 216, 250, 0.28)',
    },
  },
  {
    id: 'lavender',
    name: 'Lavender',
    swatchNormal: '#C4B5FD',
    swatchSoft: '#DDD6FE',
    normal: {
      50: '#F8F6FF',
      100: '#EDE9FE',
      200: '#D6CCFE',
      300: '#C4B5FD',
      400: '#AB96FA',
      500: '#9275F4',
      600: '#6B4CD1',
      700: '#5538B0',
      900: '#231D3A',
      950: '#191529',
      shadowRgba: 'rgba(171, 150, 250, 0.32)',
    },
    soft: {
      50: '#FAF8FF',
      100: '#F3F0FE',
      200: '#E7E1FE',
      300: '#DDD6FE',
      400: '#CCC1FD',
      500: '#B5A4FA',
      600: '#7E64D8',
      700: '#634CB4',
      900: '#26213B',
      950: '#1C182A',
      shadowRgba: 'rgba(204, 193, 253, 0.28)',
    },
  },
  {
    id: 'peach',
    name: 'Soft Peach',
    swatchNormal: '#FDBA74',
    swatchSoft: '#FED7AA',
    normal: {
      50: '#FFF9F2',
      100: '#FFEDD5',
      200: '#FED19D',
      300: '#FDBA74',
      400: '#FA9F48',
      500: '#EE8426',
      600: '#C25E0C',
      700: '#9D480A',
      900: '#362314',
      950: '#25180E',
      shadowRgba: 'rgba(250, 159, 72, 0.32)',
    },
    soft: {
      50: '#FFFAF5',
      100: '#FFF2E2',
      200: '#FEE2C2',
      300: '#FED7AA',
      400: '#FDC388',
      500: '#F7AC62',
      600: '#C97428',
      700: '#A35A1A',
      900: '#362618',
      950: '#251A11',
      shadowRgba: 'rgba(253, 195, 136, 0.28)',
    },
  },
  {
    id: 'rose',
    name: 'Blush Rose',
    swatchNormal: '#FDA4AF',
    swatchSoft: '#FECDD3',
    normal: {
      50: '#FFF5F7',
      100: '#FFE4E8',
      200: '#FEC0C8',
      300: '#FDA4AF',
      400: '#FB7E8F',
      500: '#F0596E',
      600: '#C6344B',
      700: '#A12338',
      900: '#381B22',
      950: '#261318',
      shadowRgba: 'rgba(251, 126, 143, 0.32)',
    },
    soft: {
      50: '#FFF8F9',
      100: '#FFECEF',
      200: '#FED9DE',
      300: '#FECDD3',
      400: '#FDB5BF',
      500: '#F892A0',
      600: '#CA4E61',
      700: '#A6384A',
      900: '#381F25',
      950: '#26161A',
      shadowRgba: 'rgba(253, 181, 191, 0.28)',
    },
  },
  {
    id: 'amber',
    name: 'Warm Gold',
    swatchNormal: '#FDE047',
    swatchSoft: '#FEF08A',
    normal: {
      50: '#FEFDF2',
      100: '#FEF9C3',
      200: '#FEEB7E',
      300: '#FDE047',
      400: '#F7CE1F',
      500: '#E5B40A',
      600: '#A87D04',
      700: '#856003',
      900: '#312A10',
      950: '#221D0B',
      shadowRgba: 'rgba(247, 206, 31, 0.32)',
    },
    soft: {
      50: '#FEFEF5',
      100: '#FEFBE0',
      200: '#FEF4AC',
      300: '#FEF08A',
      400: '#FCE562',
      500: '#F2D237',
      600: '#B08A13',
      700: '#8C6C0C',
      900: '#322C14',
      950: '#231F0E',
      shadowRgba: 'rgba(252, 229, 98, 0.28)',
    },
  },
  {
    id: 'teal',
    name: 'Aqua Teal',
    swatchNormal: '#5EEAD4',
    swatchSoft: '#99F6E4',
    normal: {
      50: '#F1FDFB',
      100: '#CCFBF1',
      200: '#8DF4E3',
      300: '#5EEAD4',
      400: '#38D9C1',
      500: '#1DC0A7',
      600: '#0E8F7C',
      700: '#0B7062',
      900: '#122E2B',
      950: '#0F211F',
      shadowRgba: 'rgba(56, 217, 193, 0.32)',
    },
    soft: {
      50: '#F5FEFC',
      100: '#E0FCF6',
      200: '#B8F9EC',
      300: '#99F6E4',
      400: '#76EED9',
      500: '#4DDDC5',
      600: '#229C89',
      700: '#197B6C',
      900: '#16302D',
      950: '#122321',
      shadowRgba: 'rgba(118, 238, 217, 0.28)',
    },
  },
];

export function getThemePalette(id: ThemeAccentId): ThemePalette {
  return THEME_ACCENT_PALETTES.find((p) => p.id === id) || THEME_ACCENT_PALETTES[0];
}

export function getThemeAccentTokens(id: ThemeAccentId, softness: ThemeSoftness) {
  const palette = getThemePalette(id);
  return softness === 'soft' ? palette.soft : palette.normal;
}

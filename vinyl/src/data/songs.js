import weMaloCover from '../assets/Amr Diab.jpeg'
import khalikM3ayaCover from '../assets/_ (10).jpeg'
import fromTheStartCover from '../assets/Laufey from the start.jpeg'
import weMaloAudio from '../audio/02.We_Maloh.mp3'
import khalikM3ayaAudio from '../audio/10.Khalik_Maaaya.mp3'
import fromTheStartAudio from '../audio/From The Start.mp3'

export const SONGS = [
  {
    id: 1,
    title: 'We Malo',
    artist: 'Amr Diab',
    album: 'El Lilady',
    genre: 'Arabic Pop',
    year: 2007,
    duration: 288,
    catalogNo: 'VNL-001',
    description:
      'A signature warm acoustic-electronic ballad blending Mediterranean guitar phrasing with timeless vocal melody.',
    cover: weMaloCover,
    audioUrl: weMaloAudio,
    palette: {
      primary: 'rgba(24, 68, 52, 0.48)',
      secondary: 'rgba(130, 82, 54, 0.22)',
    },
  },
  {
    id: 2,
    title: 'Khalik M3aya',
    artist: 'Amr Diab',
    album: 'El Lilady',
    genre: 'Arabic Pop',
    year: 2007,
    duration: 234,
    catalogNo: 'VNL-002',
    description:
      'An intimate, atmospheric groove built around crisp percussion and evocative late-night synth textures.',
    cover: khalikM3ayaCover,
    audioUrl: khalikM3ayaAudio,
    palette: {
      primary: 'rgba(148, 92, 42, 0.44)',
      secondary: 'rgba(72, 92, 44, 0.26)',
    },
  },
  {
    id: 3,
    title: 'From The Start',
    artist: 'Laufey',
    album: 'Bewitched',
    genre: 'Jazz Pop',
    year: 2023,
    duration: 169,
    catalogNo: 'VNL-003',
    description:
      'A breezy bossa-nova jazz confession pairing classic orchestral strings with effortless vocal warmth.',
    cover: fromTheStartCover,
    audioUrl: fromTheStartAudio,
    palette: {
      primary: 'rgba(36, 64, 130, 0.5)',
      secondary: 'rgba(185, 38, 32, 0.28)',
    },
  },
]

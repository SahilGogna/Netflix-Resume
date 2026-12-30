import photo from '../assets/original/portrait-720.webp';
import small from '../assets/original/portrait-420.webp';
import large from '../assets/original/portrait-1100.webp';
import pdf from '../assets/original/Sushmita_Dasari_Resume.pdf?inline';

export { pdf };
export const portrait = {
  src: photo,
  avatar: small,
  srcSet: `${small} 420w, ${photo} 720w, ${large} 1100w`,
  alt: 'Portrait of Sushmita Dasari',
};

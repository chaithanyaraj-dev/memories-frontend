import { styled } from '@mui/material/styles';

export const AppBarBox = styled('div')(({ theme }) => ({
  borderRadius: 15,
  margin: '30px 0',
  padding: '10px 20px',
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
}));

export const Heading = styled('h1')(() => ({
  color: 'rgba(0,183,255,1)',
}));

export const Image = styled('img')(() => ({
  marginLeft: '15px',
  height: '60px',
  width: '60px',
  objectFit: 'contain',
}));
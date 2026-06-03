import React from 'react';
import { Box, Typography } from '@mui/material';
import { WHITE_KEYS_88 } from '../../../utils/music';

export const Piano: React.FC<{ currentNote: string }> = ({ currentNote }) => (
  <Box sx={{ height: '140px', display: 'flex', width: '100%', bgcolor: '#000', borderTop: '4px solid #222' }}>
    {WHITE_KEYS_88.map((key) => {
      const isWhiteActive = currentNote === key.name;
      const isBlackActive = currentNote === `${key.note}#${key.octave}`;

      return (
        <Box key={key.name} sx={{ flex: 1, position: 'relative' }}>
          <Box sx={{
            width: '100%', height: '100%',
            bgcolor: isWhiteActive ? '#e0f7fa' : '#fff',
            borderRight: '1px solid #ccc',
            boxShadow: isWhiteActive ? '0 0 20px #00e5ff, inset 0 0 10px #00e5ff' : 'none',
            display: 'flex', alignItems: 'flex-end', justifyContent: 'center', pb: 0.5,
          }}>
            <Typography sx={{
              color: isWhiteActive ? '#00838f' : '#666',
              fontSize: '0.6rem', fontWeight: 'bold',
              opacity: (key.note === 'C' || isWhiteActive) ? 1 : 0,
            }}>
              {key.name}
            </Typography>
          </Box>

          {key.hasBlackRight && (
            <Box sx={{
              position: 'absolute', top: 0, right: '-35%', width: '70%', height: '60%',
              bgcolor: isBlackActive ? '#ff4081' : '#111',
              zIndex: 10, borderRadius: '0 0 3px 3px',
              boxShadow: isBlackActive
                ? '0 0 20px #ff007f, inset 0 0 10px #ff007f'
                : '1px 1px 3px rgba(0,0,0,0.5)',
              border: isBlackActive ? '1px solid #fff' : '1px solid #000',
            }} />
          )}
        </Box>
      );
    })}
  </Box>
);

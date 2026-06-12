import React from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  CircularProgress,
  Box,
} from '@mui/material';
import { Warning as WarningIcon } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { brandColors } from '../theme';

interface DeleteConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading?: boolean;
}

export function DeleteConfirmDialog({
  open,
  onClose,
  onConfirm,
  isLoading = false,
}: DeleteConfirmDialogProps): React.JSX.Element {
  const { t } = useTranslation();

  return (
    <Dialog
      open={open}
      onClose={isLoading ? undefined : onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: 'hidden',
        },
      }}
    >
      {/* Colored top border */}
      <Box sx={{ height: 4, backgroundColor: '#D32F2F' }} />

      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          pt: 3,
          pb: 1,
        }}
      >
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            backgroundColor: '#FFEBEE',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <WarningIcon sx={{ color: '#D32F2F', fontSize: 22 }} />
        </Box>
        <Box sx={{ fontWeight: 700, fontSize: '1.1rem' }}>
          {t('dialog.deleteTitle')}
        </Box>
      </DialogTitle>

      <DialogContent sx={{ pb: 2 }}>
        <DialogContentText sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
          {t('dialog.deleteMessage')}
        </DialogContentText>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
        <Button
          onClick={onClose}
          disabled={isLoading}
          variant="outlined"
          color="inherit"
          sx={{
            flex: 1,
            borderColor: 'divider',
            color: 'text.secondary',
            '&:hover': { borderColor: 'text.secondary' },
          }}
        >
          {t('dialog.cancel')}
        </Button>
        <Button
          onClick={onConfirm}
          disabled={isLoading}
          variant="contained"
          color="error"
          sx={{
            flex: 1,
            background: 'linear-gradient(135deg, #D32F2F 0%, #B71C1C 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #C62828 0%, #B71C1C 100%)',
            },
          }}
          startIcon={
            isLoading ? (
              <CircularProgress size={16} color="inherit" />
            ) : undefined
          }
        >
          {isLoading ? t('form.deleting') : t('dialog.confirm')}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

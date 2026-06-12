import React from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Save as SaveIcon,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useSnackbar } from 'notistack';
import { createRequest } from '../services/requests.service';
import { REQUEST_TYPES, RequestType } from '../types/request.types';
import { brandColors } from '../theme';

const createRequestSchema = z.object({
  title: z
    .string()
    .min(1, 'validation.titleRequired')
    .max(255, 'validation.titleTooLong'),
  type: z.enum(
    [
      'บริการ Find Fulltext 4U',
      'บริการตรวจการคัดลอกผลงาน (iThenticate)',
      'บริการนำส่งหนังสือ (Book Delivery)',
    ],
    { required_error: 'validation.typeRequired' },
  ),
  requester_name: z
    .string()
    .min(1, 'validation.requesterNameRequired')
    .max(255, 'validation.requesterNameTooLong'),
  requester_email: z
    .string()
    .min(1, 'validation.emailRequired')
    .max(255, 'validation.emailTooLong')
    .email('validation.emailInvalid'),
  description: z.string().min(1, 'validation.descriptionRequired'),
});

type FormValues = z.infer<typeof createRequestSchema>;

export default function RequestCreatePage(): React.JSX.Element {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { enqueueSnackbar } = useSnackbar();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(createRequestSchema),
    defaultValues: {
      title: '',
      type: undefined,
      requester_name: '',
      requester_email: '',
      description: '',
    },
  });

  const mutation = useMutation({
    mutationFn: createRequest,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['requests'] });
      enqueueSnackbar(t('snackbar.createSuccess'), { variant: 'success' });
      navigate('/');
    },
    onError: (error: Error) => {
      enqueueSnackbar(error.message || t('snackbar.createError'), {
        variant: 'error',
      });
    },
  });

  const onSubmit = (values: FormValues): void => {
    mutation.mutate({
      title: values.title,
      type: values.type as RequestType,
      requester_name: values.requester_name,
      requester_email: values.requester_email,
      description: values.description,
    });
  };

  return (
    <Box sx={{ maxWidth: 720, mx: 'auto' }}>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/')}
          variant="text"
          color="inherit"
          sx={{ mb: 1.5, color: 'text.secondary' }}
        >
          {t('common.back')}
        </Button>
        <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
          {t('form.createTitle')}
        </Typography>
      </Box>

      {/* Form Card */}
      <Card elevation={0}>
        <Box
          sx={{
            height: 5,
            background: `linear-gradient(90deg, ${brandColors.primaryDark} 0%, ${brandColors.primaryBlue} 50%, ${brandColors.sky} 100%)`,
          }}
        />
        <CardContent sx={{ p: { xs: 2, sm: 4 } }}>
          {mutation.isError && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {mutation.error instanceof Error
                ? mutation.error.message
                : t('snackbar.createError')}
            </Alert>
          )}

          <Box
            component="form"
            onSubmit={(e) => void handleSubmit(onSubmit)(e)}
            noValidate
          >
            <Stack spacing={3}>
              {/* Title */}
              <Controller
                name="title"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={t('form.title')}
                    placeholder={t('form.titlePlaceholder')}
                    error={!!errors.title}
                    helperText={errors.title ? t(errors.title.message ?? '') : ''}
                    fullWidth
                    required
                    inputProps={{ maxLength: 255 }}
                  />
                )}
              />

              {/* Service Type */}
              <Controller
                name="type"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.type} required>
                    <InputLabel>{t('form.type')}</InputLabel>
                    <Select
                      {...field}
                      label={t('form.type')}
                      value={field.value ?? ''}
                      displayEmpty
                    >
                      {REQUEST_TYPES.map((type) => (
                        <MenuItem key={type} value={type}>
                          {type}
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.type && (
                      <FormHelperText>
                        {t(errors.type.message ?? '')}
                      </FormHelperText>
                    )}
                  </FormControl>
                )}
              />

              {/* Requester Name & Email (side by side on larger screens) */}
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                  gap: 2,
                }}
              >
                <Controller
                  name="requester_name"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label={t('form.requesterName')}
                      placeholder={t('form.requesterNamePlaceholder')}
                      error={!!errors.requester_name}
                      helperText={
                        errors.requester_name
                          ? t(errors.requester_name.message ?? '')
                          : ''
                      }
                      fullWidth
                      required
                      inputProps={{ maxLength: 255 }}
                    />
                  )}
                />

                <Controller
                  name="requester_email"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label={t('form.requesterEmail')}
                      placeholder={t('form.requesterEmailPlaceholder')}
                      type="email"
                      error={!!errors.requester_email}
                      helperText={
                        errors.requester_email
                          ? t(errors.requester_email.message ?? '')
                          : ''
                      }
                      fullWidth
                      required
                      inputProps={{ maxLength: 255 }}
                    />
                  )}
                />
              </Box>

              {/* Description */}
              <Controller
                name="description"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={t('form.description')}
                    placeholder={t('form.descriptionPlaceholder')}
                    multiline
                    rows={5}
                    error={!!errors.description}
                    helperText={
                      errors.description
                        ? t(errors.description.message ?? '')
                        : ''
                    }
                    fullWidth
                    required
                  />
                )}
              />

              {/* Actions */}
              <Box
                sx={{
                  display: 'flex',
                  gap: 2,
                  justifyContent: 'flex-end',
                  pt: 1,
                }}
              >
                <Button
                  variant="outlined"
                  color="inherit"
                  onClick={() => navigate('/')}
                  disabled={mutation.isPending}
                  sx={{ color: 'text.secondary', borderColor: 'divider' }}
                >
                  {t('form.cancel')}
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={mutation.isPending}
                  startIcon={
                    mutation.isPending ? (
                      <CircularProgress size={16} color="inherit" />
                    ) : (
                      <SaveIcon />
                    )
                  }
                >
                  {mutation.isPending ? t('form.saving') : t('form.submitCreate')}
                </Button>
              </Box>
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

import React, { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Divider,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  Skeleton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Delete as DeleteIcon,
  Save as SaveIcon,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useSnackbar } from 'notistack';
import {
  getRequest,
  updateRequest,
  deleteRequest,
} from '../services/requests.service';
import { REQUEST_TYPES, RequestType } from '../types/request.types';
import { DeleteConfirmDialog } from '../components/DeleteConfirmDialog';
import { brandColors } from '../theme';

const editRequestSchema = z.object({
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

type FormValues = z.infer<typeof editRequestSchema>;

function FormSkeleton(): React.JSX.Element {
  return (
    <Stack spacing={3}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Skeleton key={i} variant="rounded" height={56} animation="wave" />
      ))}
    </Stack>
  );
}

export default function RequestEditPage(): React.JSX.Element {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const queryClient = useQueryClient();
  const { enqueueSnackbar } = useSnackbar();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const requestId = Number(id);

  const {
    data: request,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['request', requestId],
    queryFn: () => getRequest(requestId),
    enabled: !!requestId && !isNaN(requestId),
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<FormValues>({
    resolver: zodResolver(editRequestSchema),
    defaultValues: {
      title: '',
      type: undefined,
      requester_name: '',
      requester_email: '',
      description: '',
    },
  });

  // Populate form when data loads
  useEffect(() => {
    if (request) {
      reset({
        title: request.title,
        type: request.type as FormValues['type'],
        requester_name: request.requester_name,
        requester_email: request.requester_email,
        description: request.description,
      });
    }
  }, [request, reset]);

  const updateMutation = useMutation({
    mutationFn: (values: FormValues) =>
      updateRequest(requestId, {
        title: values.title,
        type: values.type as RequestType,
        requester_name: values.requester_name,
        requester_email: values.requester_email,
        description: values.description,
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['requests'] });
      await queryClient.invalidateQueries({ queryKey: ['request', requestId] });
      enqueueSnackbar(t('snackbar.updateSuccess'), { variant: 'success' });
      navigate('/');
    },
    onError: (err: Error) => {
      enqueueSnackbar(err.message || t('snackbar.updateError'), {
        variant: 'error',
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteRequest(requestId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['requests'] });
      queryClient.removeQueries({ queryKey: ['request', requestId] });
      enqueueSnackbar(t('snackbar.deleteSuccess'), { variant: 'success' });
      navigate('/');
    },
    onError: (err: Error) => {
      setDeleteDialogOpen(false);
      enqueueSnackbar(err.message || t('snackbar.deleteError'), {
        variant: 'error',
      });
    },
  });

  const onSubmit = (values: FormValues): void => {
    updateMutation.mutate(values);
  };

  const handleDeleteConfirm = (): void => {
    deleteMutation.mutate();
  };

  if (isError) {
    return (
      <Box sx={{ maxWidth: 720, mx: 'auto' }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/')}
          sx={{ mb: 2, color: 'text.secondary' }}
        >
          {t('common.back')}
        </Button>
        <Alert severity="error">
          {error instanceof Error ? error.message : t('snackbar.loadError')}
        </Alert>
      </Box>
    );
  }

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
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 700, color: 'text.primary' }}>
            {t('form.editTitle')}
            {request && (
              <Typography
                component="span"
                sx={{
                  ml: 1.5,
                  fontWeight: 400,
                  fontSize: '0.9rem',
                  color: brandColors.primaryBlue,
                  fontFamily: 'monospace',
                }}
              >
                #{request.id}
              </Typography>
            )}
          </Typography>
        </Box>
      </Box>

      {/* Form Card */}
      <Card elevation={0}>
        <Box
          sx={{
            height: 5,
            background: `linear-gradient(90deg, ${brandColors.primaryDark} 0%, ${brandColors.brandBlue} 50%, ${brandColors.teal} 100%)`,
          }}
        />
        <CardContent sx={{ p: { xs: 2, sm: 4 } }}>
          {updateMutation.isError && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {updateMutation.error instanceof Error
                ? updateMutation.error.message
                : t('snackbar.updateError')}
            </Alert>
          )}

          {isLoading ? (
            <FormSkeleton />
          ) : (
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

                {/* Requester Name & Email */}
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

                <Divider />

                {/* Actions */}
                <Box
                  sx={{
                    display: 'flex',
                    gap: 2,
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                  }}
                >
                  {/* Delete Button */}
                  <Button
                    variant="outlined"
                    color="error"
                    startIcon={<DeleteIcon />}
                    onClick={() => setDeleteDialogOpen(true)}
                    disabled={updateMutation.isPending || deleteMutation.isPending}
                    sx={{
                      borderColor: 'error.main',
                      '&:hover': {
                        backgroundColor: '#FFF5F5',
                      },
                    }}
                  >
                    {t('form.delete')}
                  </Button>

                  {/* Save / Cancel */}
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button
                      variant="outlined"
                      color="inherit"
                      onClick={() => navigate('/')}
                      disabled={updateMutation.isPending || deleteMutation.isPending}
                      sx={{ color: 'text.secondary', borderColor: 'divider' }}
                    >
                      {t('form.cancel')}
                    </Button>
                    <Button
                      type="submit"
                      variant="contained"
                      disabled={
                        updateMutation.isPending ||
                        deleteMutation.isPending ||
                        !isDirty
                      }
                      startIcon={
                        updateMutation.isPending ? (
                          <CircularProgress size={16} color="inherit" />
                        ) : (
                          <SaveIcon />
                        )
                      }
                    >
                      {updateMutation.isPending
                        ? t('form.saving')
                        : t('form.submitUpdate')}
                    </Button>
                  </Box>
                </Box>
              </Stack>
            </Box>
          )}
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDeleteConfirm}
        isLoading={deleteMutation.isPending}
      />
    </Box>
  );
}

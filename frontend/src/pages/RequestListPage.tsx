import React, { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  IconButton,
  Paper,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tooltip,
  Typography,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Refresh as RefreshIcon,
  Inbox as InboxIcon,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getRequests } from '../services/requests.service';
import { Request } from '../types/request.types';
import { brandColors } from '../theme';

const TYPE_COLORS: Record<string, { bg: string; color: string }> = {
  'บริการ Find Fulltext 4U': { bg: '#E3F2FD', color: brandColors.primaryDark },
  'บริการตรวจการคัดลอกผลงาน (iThenticate)': { bg: '#E8EAF6', color: brandColors.brandBlue },
  'บริการนำส่งหนังสือ (Book Delivery)': { bg: '#E0F2F1', color: '#00695C' },
};

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('th-TH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function TableSkeletonRows({ count }: { count: number }): React.JSX.Element {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <TableRow key={i}>
          {Array.from({ length: 7 }).map((_, j) => (
            <TableCell key={j}>
              <Skeleton animation="wave" height={24} />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  );
}

export default function RequestListPage(): React.JSX.Element {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [page, setPage] = useState(0); // MUI TablePagination is 0-based
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ['requests', page + 1, rowsPerPage],
    queryFn: () => getRequests({ page: page + 1, limit: rowsPerPage }),
  });

  const handleChangePage = (_: unknown, newPage: number): void => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>): void => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Box>
      {/* Page Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: { xs: 'flex-start', sm: 'center' },
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}
          >
            {t('list.pageTitle')}
          </Typography>
          {data && (
            <Typography variant="body2" color="text.secondary">
              {t('list.total', { count: data.total })}
            </Typography>
          )}
        </Box>

        <Box sx={{ display: 'flex', gap: 1 }}>
          <Tooltip title="Refresh">
            <IconButton
              onClick={() => void refetch()}
              disabled={isFetching}
              size="small"
              sx={{ border: '1px solid', borderColor: 'divider' }}
            >
              <RefreshIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => navigate('/requests/new')}
            sx={{ whiteSpace: 'nowrap' }}
          >
            {t('list.addButton')}
          </Button>
        </Box>
      </Box>

      {/* Error State */}
      {isError && (
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={() => void refetch()}>
              {t('common.retry')}
            </Button>
          }
          sx={{ mb: 2 }}
        >
          {error instanceof Error ? error.message : t('common.error')}
        </Alert>
      )}

      {/* Table Card */}
      <Card elevation={0}>
        <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
          <TableContainer component={Paper} elevation={0}>
            <Table sx={{ minWidth: 800 }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ width: 60 }}>{t('table.id')}</TableCell>
                  <TableCell sx={{ minWidth: 200 }}>{t('table.title')}</TableCell>
                  <TableCell sx={{ minWidth: 220 }}>{t('table.type')}</TableCell>
                  <TableCell sx={{ minWidth: 150 }}>{t('table.requesterName')}</TableCell>
                  <TableCell sx={{ minWidth: 180 }}>{t('table.requesterEmail')}</TableCell>
                  <TableCell sx={{ minWidth: 150 }}>{t('table.createdAt')}</TableCell>
                  <TableCell sx={{ width: 80, textAlign: 'center' }}>{t('table.actions')}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {isLoading ? (
                  <TableSkeletonRows count={rowsPerPage} />
                ) : data && data.data.length > 0 ? (
                  data.data.map((request: Request) => (
                    <TableRow key={request.id}>
                      <TableCell>
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 600,
                            color: brandColors.primaryBlue,
                            fontFamily: 'monospace',
                          }}
                        >
                          #{request.id}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 500,
                            color: 'text.primary',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                          }}
                        >
                          {request.title}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={request.type}
                          size="small"
                          sx={{
                            backgroundColor:
                              TYPE_COLORS[request.type]?.bg ?? '#F5F5F5',
                            color: TYPE_COLORS[request.type]?.color ?? '#333',
                            fontWeight: 500,
                            fontSize: '0.7rem',
                            maxWidth: 210,
                            height: 'auto',
                            '& .MuiChip-label': {
                              whiteSpace: 'normal',
                              lineHeight: 1.4,
                              py: 0.5,
                            },
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.primary">
                          {request.requester_name}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ fontFamily: 'monospace', fontSize: '0.8rem' }}
                        >
                          {request.requester_email}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
                          {formatDate(request.created_at)}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ textAlign: 'center' }}>
                        <Tooltip title={t('common.edit')}>
                          <IconButton
                            size="small"
                            onClick={() => navigate(`/requests/${request.id}/edit`)}
                            sx={{
                              color: brandColors.primaryBlue,
                              '&:hover': {
                                backgroundColor: '#E3F4FD',
                                color: brandColors.primaryDark,
                              },
                            }}
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  !isLoading && (
                    <TableRow>
                      <TableCell colSpan={7}>
                        <Box
                          sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            py: 6,
                            gap: 1.5,
                            color: 'text.secondary',
                          }}
                        >
                          <InboxIcon sx={{ fontSize: 48, opacity: 0.4 }} />
                          <Typography variant="body1" sx={{ fontWeight: 500 }}>
                            {t('list.noData')}
                          </Typography>
                          <Button
                            variant="outlined"
                            startIcon={<AddIcon />}
                            size="small"
                            onClick={() => navigate('/requests/new')}
                          >
                            {t('list.addButton')}
                          </Button>
                        </Box>
                      </TableCell>
                    </TableRow>
                  )
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Pagination */}
          {data && (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                borderTop: '1px solid',
                borderColor: 'divider',
                px: 1,
              }}
            >
              {isFetching && !isLoading && (
                <CircularProgress size={16} sx={{ mr: 2 }} />
              )}
              <TablePagination
                component="div"
                count={data.total}
                page={page}
                onPageChange={handleChangePage}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                rowsPerPageOptions={[5, 10, 25, 50]}
                labelRowsPerPage={t('list.rowsPerPage')}
                labelDisplayedRows={({ from, to, count }) =>
                  `${from}–${to} ${t('list.of')} ${count}`
                }
              />
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}

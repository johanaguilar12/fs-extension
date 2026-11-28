import { Alert } from '@mui/material'
import { useNotification } from '../stores/notificationStore'

const Notification = () => {
  const notification = useNotification()

  if (!notification) {
    return null
  }

  return (
    <Alert
      severity={notification.type === 'error' ? 'error' : 'success'}
      sx={{ my: 2 }}
    >
      {notification.message}
    </Alert>
  )
}

export default Notification

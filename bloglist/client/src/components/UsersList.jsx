import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip
} from '@mui/material'
import { useUsers, useUsersActions } from '../stores/usersStore'

const UsersList = () => {
  const users = useUsers()
  const { initializeUsers } = useUsersActions()

  useEffect(() => {
    initializeUsers()
  }, [initializeUsers])

  return (
    <div>
      <Typography variant="h4" component="h2" sx={{ my: 2 }}>
        Users
      </Typography>
      <TableContainer component={Paper} elevation={2}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>User</TableCell>
              <TableCell align="right" sx={{ fontWeight: 'bold' }}>
                Blogs created
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map(user => (
              <TableRow key={user.id} hover>
                <TableCell>
                  <Link
                    to={`/users/${user.id}`}
                    style={{
                      textDecoration: 'none',
                      color: '#1976d2',
                      fontWeight: 500
                    }}
                  >
                    {user.name}
                  </Link>
                </TableCell>
                <TableCell align="right">
                  <Chip
                    label={String(user.blogs.length)}
                    size="small"
                    color={user.blogs.length > 0 ? 'primary' : 'default'}
                    variant="outlined"
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  )
}

export default UsersList

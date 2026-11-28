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
  Paper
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
              <TableCell>User</TableCell>
              <TableCell align="right">blogs created</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map(user => (
              <TableRow key={user.id} hover>
                <TableCell>
                  <Link to={`/users/${user.id}`}>{user.name}</Link>
                </TableCell>
                <TableCell align="right">{user.blogs.length}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  )
}

export default UsersList

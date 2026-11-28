import React from 'react'
import { Alert, AlertTitle, Paper } from '@mui/material'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught an error', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <Paper elevation={2} sx={{ p: 3, mt: 3 }}>
          <Alert severity="error">
            <AlertTitle>Something went wrong</AlertTitle>
            {this.state.error?.message ||
              'An unexpected error occurred while rendering this view.'}
          </Alert>
        </Paper>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary

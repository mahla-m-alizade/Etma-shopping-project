import Drawer from '@/components/base/drawer/Drawer'
import React from 'react'
import Login from './Login'

const LoginDrawer = ({ open, handleClose }) => {
  return (
    <Drawer handleClose={handleClose} open={open}>
      <Login setOpen={handleClose} />
    </Drawer>
  )
}

export default LoginDrawer
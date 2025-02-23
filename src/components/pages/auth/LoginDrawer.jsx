// import Drawer from '@/components/base/drawer/Drawer'
import { Drawer } from '@material-tailwind/react';
import React from 'react'
import Login from './Login'



const LoginDrawer = ({ open, handleClose }) => {
  return (
    <Drawer
      placement="bottom"
      open={open}
      onClose={handleClose}
      className={` bg-white  mb-0 mt-6  ${open ? '!max-h-[50vh] !h-[50vh] fixed  z-50 rounded-t-xl' : 'hidden'} sm:hidden overflow-y-scroll `}
      overlayProps={{
        className: ' fixed z-50'
      }}
    >
      <Login setOpen={handleClose} />
    </Drawer>
  )
}

export default LoginDrawer
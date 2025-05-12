// components/layout/Sidebar.jsx
import SidebarContainer from '@/components/pages/Sidebar/SidebarContainer';
import {
  HiOutlineHome,
  HiOutlineViewBoards,
  HiOutlineTag,
  HiOutlineMap,
  HiOutlineUser
} from 'react-icons/hi';
import { BsBoxes } from 'react-icons/bs';
import { FaMapMarkerAlt } from 'react-icons/fa';

const navigation = [
  {
    name: 'پیشخوان',
    href: '/dashboard',
    icon: HiOutlineHome
  },
  {
    name: 'مدیریت تصاویر',
    href: '',
    icon: HiOutlineViewBoards,
    subMenu: [
      {
        name: 'گروه',
        href: '/dashboard/document/groups',
        icon: HiOutlineTag
      },
      {
        name: 'نوع',
        href: '/dashboard/document/types',
        icon: HiOutlineTag
      },
      {
        name: 'روابط',
        href: '/dashboard/document/relations',
        icon: HiOutlineTag
      }
    ]
  },
  {
    name: 'محصولات',
    href: '/dashboard/products',
    icon: BsBoxes
  },
  {
    name: 'آدرس ها',
    href: '/dashboard/address',
    icon: FaMapMarkerAlt
  },
  {
    name: 'محدوه های عرضه',
    href: '/dashboard/supplyRange',
    icon: HiOutlineMap
  },
  {
    name: 'اطلاعات کاربری',
    href: '/dashboard/account',
    icon: HiOutlineUser
  }
];

const teams = [
  { id: 1, name: 'فروشگاه', href: '/', initial: 'ف', current: false }
];

export default function Sidebar({ sidebarOpen, setSidebarOpen, pathname }) {
  return (
    <SidebarContainer
      sidebarOpen={sidebarOpen}
      setSidebarOpen={setSidebarOpen}
      pathname={pathname}
      navigation={navigation}
      teams={teams}
    />
  );
}

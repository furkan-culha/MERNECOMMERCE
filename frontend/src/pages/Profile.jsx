import React from 'react'
import { useSelector } from 'react-redux';
import Button from '../components/Button';

const Profile = () => {
     const {user,isAuth} = useSelector(state => state.user);

     
  return (
    <div className='min-h-screen'>
        <div className='flex  justify-center gap-5 items-center my-10'>
            <div className=''>
            <img className='w-[300px] h-[300px] rounded-full border border-black-200 ' src={user?.user?.avatar?.url|| "https://media.istockphoto.com/id/1076213158/tr/foto%C4%9Fraf/sar%C4%B1-mavi-zemin-%C3%BCzerine-konu%C5%9Fma-balonu-merhaba.jpg?s=612x612&w=is&k=20&c=ugvzOwn9mOgJIlWYzAGbLU2syiCAMI8cOiyQwTsdx3U="} alt="profile" />
        </div>
        <div className='space-y-2'>
              <div className='text-4xl font-bold'>{user?.user?.name}</div>
            <div className='text-3xl'>{user?.user?.email}</div>
            <Button text={"Profili Güncelle"} onClick={() => {}} />
        </div>
        </div>
    </div>
    
  )


}

export default Profile
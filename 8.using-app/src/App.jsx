import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

const BASE_URL = "http://localhost:4000";

function App() {

  //!İstek atmak yani get etmek
  //*async await ile de asencron yapıyı sencron hale getiririz
  const getallusers = async () => {
    const response = await axios.get(BASE_URL + "/users");
    console.log(response.data)
  }

  getuserById = async (userıd) => {
    const response = await axios.get(BASE_URL + "/users/" + userıd);
    console.log(response.data)
  }

  useEffect(() => {
    getallusers();
  }, [])

  useEffect(() => {
    getuserById(1);
  }, [])

  //post ile veri kaydetme ekleme
  const createuser = async (newuser) => {
    const response = await axios.post(`${BASE_URL}/users/`, newuser);
    console.log(response);
  }

  useEffect(() => {
    const newuser = {
      "username": "ahmet123",
      "password": "zz"
    }
    createuser(newuser)
  }, [])

  //veri güncellemek için put kullanılır
  const uptadeusers = async (userId, uptadesUser) => {
    await axios.put(`${BASE_URL}/users/${userId}`, uptadesUser);
  }

  useEffect(() => {
    uptadesUser("1", {
      "username": "hakan123",
      "password": "xx"
    })
  })
  //*veri silme

  const deleteuserById = async (userid) => {
    await axios.delete(`${BASE_URL}/users/${userid}`);
  }
  useEffect(() => {
    deleteuserById("2");
  })








  //Asenkron problem



  const getuserbyıd = async (userıd2) => {
    const response = await axios.get(BASE_URL + "/users/" + userıd2);
    return response.data;
  }

  const getuserpostbyıd = async (postid) => {
    const response = await axios.get("randomurl" + "/users/" + postid);
    return response.data;
  }

  //buna await koymazsak patlıyoruz
  const getpost = async () => {
    const response = await getuserbyıd(1);
    getuserpostbyıd(response)
  }

  useEffect(() => {
    getpost()
  })
  return (
    <div></div>
  )
}

export default App

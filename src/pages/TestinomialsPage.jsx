import React from 'react'
import MainLayout from '../MainLayout/MainLayout'
import ContactForm from '../sections/ContactForm'
import NewsLetter from '../sections/NewsLetter'
import Client from '../sections/Client'

const TestinomialsPage = () => {
  return (
    <MainLayout>
<Client />
        <ContactForm/>
    <NewsLetter />
    </MainLayout>
  )
}

export default TestinomialsPage

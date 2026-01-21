import Link from 'next/link'
import React from 'react'

function NotificationPage() {
  return (
    <div>
      <Link href={'/dashboard/archived'}>Archived</Link>
      <h1>Notifications Page</h1>
    </div>
  )
}

export default NotificationPage
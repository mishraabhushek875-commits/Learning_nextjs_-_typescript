import React from 'react'

export default async function Page({ params }) {
  const { username } = await params;

  return (
    <div>
      <h1>user profile- {username}</h1>
    </div>
  );
}

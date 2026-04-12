// Causa vs Efeito
import { useEffect, useState } from "react";

interface User {
  name: string;
  githubProfile: string;
}

function fetchUserProfile() {
  return {
    data: {
      user: {
        name: 'Joseph Oliveira',
        githubProfile: 'https://github.com/josepholiveira'
      }
    }
  }
}

export function UserProfile() {
  const [isLoadingUserProfile, setIsLoadingUserProfile] = useState(false)
  const [userData, setUserData] = useState<User>()

  useEffect(() => {
    function loadUser() {
      setIsLoadingUserProfile(true)

      const fetchUserResponse = fetchUserProfile()

      setUserData(fetchUserResponse.data.user)

      setIsLoadingUserProfile(false)
    }

    loadUser()
  })

  if (isLoadingUserProfile) {
    return <p>Loading...</p>
  }

  return (
    <div>
      <img src={`${userData?.githubProfile}.png`} alt="" />
      <a href={userData?.githubProfile}>{userData?.name}</a>
    </div>
  )
}



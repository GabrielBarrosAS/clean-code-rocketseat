// Nomenclatura de variáveis

const categories = [
  {
    title: 'User',
    followers: 5
  },
  {
    title: 'Friendly',
    followers: 50,
  },
  {
    title: 'Famous',
    followers: 500,
  },
  {
    title: 'Super Star',
    followers: 1000,
  },
]

export default async function getCategoryByFollowers(req, res) {
  const username = String(req.query.username)

  if (!username) {
    return res.status(400).json({
      message: `Please provide an username to search on the github API`
    })
  }

  const userDetailsResponse = await fetch(`https://api.github.com/users/${username}`);

  if (userDetailsResponse.status === 404) {
    return res.status(400).json({
      message: `User with username "${username}" not found`
    })
  }

  const userDetails = await userDetailsResponse.json()

  const categoriesSortedByMinimunFollowersRequired = categories.sort((a, b) => b.followers - a.followers);

  const userCategory = categoriesSortedByMinimunFollowersRequired.find(category => userDetails.followers > category.followers)

  const result = {
    username,
    category: userCategory.title
  }

  return result
}

getCategoryByFollowers({
  query: {
    username: 'josepholiveira'
  }
}, {})
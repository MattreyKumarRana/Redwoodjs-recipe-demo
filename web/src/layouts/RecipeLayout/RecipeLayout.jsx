import { routes, NavLink } from '@redwoodjs/router'

import { useAuth } from 'src/auth'

const RecipeLayout = ({ children }) => {
  const { isAuthenticated, currentUser, logOut } = useAuth()

  return (
    <>
      <header className="sticky top-0 z-10 bg-green-100 shadow">
        <div className="container mx-auto px-8 py-4">
          {/* Top Row: Title and Welcome */}
          <div className="mb-2 flex items-center justify-between">
            <h1 className="text-4xl font-extrabold text-green-700">
              🍳 My Recipe App
            </h1>
            {isAuthenticated && (
              <span className="rounded-xl border border-green-300 bg-white/60 px-4 py-1 text-lg font-medium text-gray-800 shadow-sm">
                👋 Welcome, 😉{currentUser?.name || 'User'}!
              </span>
            )}
          </div>

          {/* Bottom Row: Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-x-12 gap-y-4">
            <NavLink
              to="/"
              className="text-xl text-gray-700 hover:text-blue-600"
              activeClassName="text-xl text-blue-600"
            >
              Home
            </NavLink>

            <NavLink
              to={routes.newUserRecipe()}
              className="text-xl text-gray-700 hover:text-blue-600"
              activeClassName="text-xl text-blue-600"
            >
              Recipes
            </NavLink>

            <NavLink
              to="/about"
              className="text-xl text-gray-700 hover:text-blue-600"
              activeClassName="text-xl text-blue-600"
            >
              About
            </NavLink>

            {isAuthenticated ? (
              <button
                onClick={logOut}
                className="text-xl text-red-600 hover:underline"
              >
                Logout
              </button>
            ) : (
              <>
                <NavLink
                  to={routes.login()}
                  className="text-xl text-gray-700 hover:text-blue-600"
                  activeClassName="text-xl text-blue-600"
                >
                  Login
                </NavLink>

                <NavLink
                  to={routes.signup()}
                  className="text-xl text-gray-700 hover:text-blue-600"
                  activeClassName="text-xl text-blue-600"
                >
                  Sign Up
                </NavLink>
              </>
            )}
          </nav>
        </div>
      </header>

      <div className="flex min-h-screen flex-col bg-white">
        <main className="flex-grow bg-gray-100">{children}</main>

        <footer className="relative w-full bg-green-200 p-6 text-center text-blue-500">
          <div className="flex items-center justify-center space-x-3">
            {/* 🔥 Tandoori Flame */}
            <div className="flame"></div>
            <div className="flame delay-100"></div>
            <div className="flame delay-200"></div>

            {/* Footer Text */}
            <p className="text-lg font-semibold text-gray-700">
              Made with love & spice 🔥 | Create Recipes
            </p>
          </div>
        </footer>
      </div>
    </>
  )
}

export default RecipeLayout

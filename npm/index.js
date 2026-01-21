//! introduce to npm


// • npm is a popular package manager which comes bundled with Node.js.
// • It is a CLI tool used to install, update, and remove external packages.
// • You can also create your own package and publish it on npmjs.com registry.
// • Do not confuse npm CLI with npmjs.com, as it's a registry where most of the packages
// of Node js are saved
// • There are alternative Node js package managers registry like JSR, which we will
// discuss in future.
// • Fun facts:
// • npm shouldn't be written in capitalized form unless you have everything as capital.
// • npm doesn't stand for Node Package Manager even though many people refer to it
// as that.It is a recursive acronymic abbreviation for "npm is not an acronym"


// Before following these commands, make sure you initialized your project.
// npm install ‹package - name >
// • Alternatively, you can use npm i
// After installation, you will notice a node_modules folder and package - lock.json
// • node_modules is what stores all the installed packages.It's usually heavy, so make
// sure to include it in gitignore so that it won't get pushed on version control and
// avoid it while sharing with others.
// • You will notice that there are some packages which you didn't install, it's because
// the package that you installed depend on those third - party packages.
// • package - lock json includes exact version of all packages that you install.It makes
// sure to prevent breaking changes in newer versions of package.
//     Now, you can use the package by importing normally as you do with core modules.
// While importing, first Node js checks for core modules, then files or folders, and at last
// looks inside node_modules.


//  we can see semantic version system

//! major . minor . patch
//?  we can symbol like ( ^ ~ * > < <= >= Range ) this all symbol to tell version update significants

// if we can install so we write like npm install <package>@4.0.0 // tell minor or patch change in package json look like -> "^4.0.0"
// if we can install so we write like npm install <package>@4.0.0 --save-exact // exact version in package json look like -> "4.0.0"
// if we can install so we write like npm install <package>@~4.0.0 // only patch version  change
// if we can install so we write like npm install <package>@* // any version
// if we can install so we write like npm install <package>@4.0.x // only patch version change
// if we can install so we write like npm install <package>@4.x // tell minor or patch change

// and also < <= > >=


// ! if we wanted to see outdated so we can write
//? npm outdated

//  so we can see like this
//? Package   Current  Wanted  Latest  Location               Depended by
//? mongoose    9.0.2   9.1.2   9.1.2  node_modules / mongoose  New folder(2)


// if suppose over package is outdated then we will update all outdated with

//?  npm update // its update all package latest version
//?  npm update <package> if we update single package then write
//! but see if i install exact version so its not update .

// see how we do it first remove package   -> npm remove <package> -> npm install package@4.0.0 then its like -> "^4.0.0" so now we can write npm update <package> so now its update but see in package.json file its not show . but its show older version but if i do npm list <package> then its show updated version and anothen packgelock.json file also see updated package



//? npm update

// • This updates all the packages in your project, but it follows the range
// defined in package json.It doesn't update to absolute latest version.

//? npx npm - check - updates

// • npx is a CLI tool that comes with npm.
// • It is used to execute a package without requiring you to install globally or
// locally.
// • It is useful for temporary usage of a package.
// • npm - check - updates is a package which you can use to upgrade your
// packages to absolute latest versions.
// • Use - u flag at the end to update the packages after reviewing.
// • This only updates package.json, then you can use npm install to update the
// packages.


// see what that means
// ? npx npm-check-updates // its tell old version to new version in package.json not update how we can update see
// npx npm - check - updates
// Need to install the following packages:
// npm - check - updates@19.3.1
// Ok to proceed ? (y) y
// Checking E: \New folder(2) \package.json
// [====================] 3 / 3 100 %

//     mongoose ^ 9.0.2  →  ^ 9.1.2

// Run npx npm - check - updates - u to upgrade package.json


// ? npx npm-check-updates -u // so we see in packagelock.json its update version but in package.json its not seen so now this commond its visible now update to package.json latest like -> 9.1.2 its update


//! see now we can see globaly package install we can see its locally but now we can see globally how to install

// Up until now, we have been installing packages locally:
// To install package globally.
// • npm install - g npm - check - updates
// • On Linux, and macOS, you might have to prefix it with sudo
// • This package gets installed globally, and you can access from
// anywhere.
// • You can try running npm - check - updates command anywhere in any
// projects without using npx.
// • npm - check - updates also have an alias named ncu.which you can also
// use.
// Fun fact: npm is itself a global package which means if you need to update
// npm.you will do: npm install -g npm

// see example
//? npm install -g <package>
// see its install global but its not show on package.json dependencies because its globally install

// see

// npm install -g npm-check-updates
// so now we can run direct npm-check-updates or ncu
// we dont write npx to run code because its globally install so we can write npm-check-updates to run

// another package we install globally with versions see
// npm install -g nodemon@4.0.0

// so its now install this version how to check global package outdated or not see
// npm outdated -g
// if suppose any version is outdated then its visible but if its not outdated then its shows nothing

// see same as update // npm update -g <package-name>
// see same as remove // npm remove -g <package-name>



// Development dependencies are the packages that aren't needed for
// functioning of your project in production.
// This can be for formatting, linting, testing, and so on.
// If you use pm install--production, those packages won't be installed, but
// they will be installed if you don't use production flag.
// npm install - D eslint
// • This will install eslint as a development dependency.
// • You will see it in separate property inside package json named
// "devDependencies"

// see how to install dev dependencies

// npm install -D <package-name>  so now in package json file you see ->  devdependeies : {... }

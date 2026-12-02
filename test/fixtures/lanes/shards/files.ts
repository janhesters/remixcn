// Stands in for the e2e lane's runner: it lists the files check passed it and passes one test.
process.stdout.write(`files: ${process.argv.slice(2).join(' ')}\nℹ pass 1\n`)

const CLIENT_IDs = {
  development: '123861248423-dlsj71r5p65jc4nlt3qi61nums2qfjck.apps.googleusercontent.com',
  production: '123861248423-1vlpcgs6p0m92ti4duspi8j70e7b71pc.apps.googleusercontent.com'
}

export const CLIENT_ID = CLIENT_IDs[process.env.NODE_ENV];
# Technical Notes

## Docker Challenges
1. **Dockerfile missing initially**

- Problem: When I first tried to build the image, I received the error message `no such file or directory` because the Dockerfile was missing.

- Solution: I created a correct Dockerfile and included all the necessary instructions to build the application.

2. **Port conflicts on Windows**

- Problem: I received the error `ports are not available` when trying to run the container because Windows was blocking the use of default ports.

- Solution: I used a higher available port (e.g., 5173) instead of 3000, and the problem was resolved.

3. **Docker Desktop not starting / API errors**

- Problem: PowerShell was unable to connect to the Docker daemon (`failed to connect to the Docker API`).

- Solution: I restarted Docker Desktop and verified that it was running before running any `docker run` or `docker-compose` commands.

4. **React Project Issues**

- Problem: Initially, files like `reportWebVitals.js` were missing, causing build errors.

- Solution: I deleted the unused files and modified the project files to be compatible with Docker.

## Git/GitHub Notes

- Thanks to my previous experience, I had no problems uploading the project to GitHub.

- All commits were well-organized and clearly defined to show the project's progress.

- The repository was created with the professional name `campus-dictionary`, with a clear README and a well-organized project structure.

## Lessons Learned
- The importance of planning the Dockerfile before starting the build to avoid recurring errors.

- Checking the available ports on Windows before running the containers.

- Using Git commands professionally to maintain a well-organized change history.
// invalid user input
// missing files
// server connection failures

// class InvalidUserInputError extends Error {
// constructor(message: string) {
//   super(message);
//   this.name = "InvalidUserInputError";
// }
// }

export class ServerConnectionFailure extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ServerConnectionFailure";
  }
}

class UserInputError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "UserInputError";
  }
}

class MissingFilesError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MissingFilesError";
  }
}

// class ServerConnectionFailure extends Error {
//   constructor(message: string) {
//     super(message);
//     this.name = "ServerConnectionFailure";
//   }
// }
export function errorHandler(error: unknown): void {
}
  function validateUserInput(input: string) {
    if (input.length < 3) {
      throw new UserInputError(
        "Input must be at least 3 characters long to search for a product.",
      );
    }
  }

  function validateMissingFiles(files: string) {
    if (!files) {
      throw new MissingFilesError("The files are missing for this product.");
    }
  }

  // function validateServerConnection(input: string) {
  // if (input.length < 3) {
  // throw new ServerConnectionFailure("There has been a server connection failure.");
  // }
  // }

  function handleError(error: unknown): void {
    if (error instanceof UserInputError) {
      console.error("User Input Error:", error.message);
    } else if (error instanceof MissingFilesError) {
      console.error("Missing Files Error:", error.message);
    } else if (error instanceof ServerConnectionFailure) {
      console.error("Server Connection Error:", error.message);
    } else if (error instanceof Error) {
      console.error("Unknown Error:", error.message);
    }
  }

  try {
    validateUserInput("No");
  } catch (Error) {
    handleError(Error);
  }

  try {
    validateMissingFiles("");
  } catch (Error) {
    handleError(Error);
  }

// console.error("Validation Error:", Error.message);

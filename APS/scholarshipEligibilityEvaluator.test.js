const evaluator = require('./index');

describe('Equivalence Classes', () => {
  it('should return APPROVED for a valid applicant', () => {
    // Arrange
    const applicant = {
      age: 21,
      gpa: 9.0,
      attendanceRate: 100.0,
      hasRequiredCourses: true,
      disciplinaryRecord: false,
    };

    // Act
    const result = evaluator.evaluateScholarship(
      applicant.age,
      applicant.gpa,
      applicant.attendanceRate,
      applicant.hasRequiredCourses,
      applicant.disciplinaryRecord
    );

    // Assert
    expect(result.status).toBe(evaluator.Status.APPROVED);
  });

  it('should return REJECTED for an applicant under 16', () => {
    // Arrange
    const applicant = {
      age: 15,
      gpa: 9.0,
      attendanceRate: 100.0,
      hasRequiredCourses: true,
      disciplinaryRecord: false,
    };

    // Act
    const result = evaluator.evaluateScholarship(
      applicant.age,
      applicant.gpa,
      applicant.attendanceRate,
      applicant.hasRequiredCourses,
      applicant.disciplinaryRecord
    );

    // Assert
    expect(result.status).toBe(evaluator.Status.REJECTED);
  });

  it('should return MANUAL REVIEW for an applicant under 18', () => {
    // Arrange
    const applicant = {
      age: 17,
      gpa: 9.0,
      attendanceRate: 100.0,
      hasRequiredCourses: true,
      disciplinaryRecord: false,
    };

    // Act
    const result = evaluator.evaluateScholarship(
      applicant.age,
      applicant.gpa,
      applicant.attendanceRate,
      applicant.hasRequiredCourses,
      applicant.disciplinaryRecord
    );

    // Assert
    expect(result.status).toBe(evaluator.Status.MANUAL_REVIEW);
  });

  it('should return REJECTED for an applicant with a GPA below 6', () => {
    // Arrange
    const applicant = {
      age: 18,
      gpa: 5.0,
      attendanceRate: 100.0,
      hasRequiredCourses: true,
      disciplinaryRecord: false,
    };

    // Act
    const result = evaluator.evaluateScholarship(
      applicant.age,
      applicant.gpa,
      applicant.attendanceRate,
      applicant.hasRequiredCourses,
      applicant.disciplinaryRecord
    );

    // Assert
    expect(result.status).toBe(evaluator.Status.REJECTED);
  });

  it('should return MANUAL REVIEW for an applicant with a GPA between 6 and 7', () => {
    // Arrange
    const applicant = {
      age: 21,
      gpa: 6.5,
      attendanceRate: 100.0,
      hasRequiredCourses: true,
      disciplinaryRecord: false,
    };

    // Act
    const result = evaluator.evaluateScholarship(
      applicant.age,
      applicant.gpa,
      applicant.attendanceRate,
      applicant.hasRequiredCourses,
      applicant.disciplinaryRecord
    );

    // Assert
    expect(result.status).toBe(evaluator.Status.MANUAL_REVIEW);
  });

  it('should return REJECTED for an applicant with an attendance rate below 75%', () => {
    // Arrange
    const applicant = {
      age: 21,
      gpa: 9.0,
      attendanceRate: 74.0,
      hasRequiredCourses: true,
      disciplinaryRecord: false,
    };

    // Act
    const result = evaluator.evaluateScholarship(
      applicant.age,
      applicant.gpa,
      applicant.attendanceRate,
      applicant.hasRequiredCourses,
      applicant.disciplinaryRecord
    );

    // Assert
    expect(result.status).toBe(evaluator.Status.REJECTED);
  });

  it('should return MANUAL REVIEW for an applicant with an attendance rate between 75% and 80%', () => {
    // Arrange
    const applicant = {
      age: 21,
      gpa: 9.0,
      attendanceRate: 78.0,
      hasRequiredCourses: true,
      disciplinaryRecord: false,
    };

    // Act
    const result = evaluator.evaluateScholarship(
      applicant.age,
      applicant.gpa,
      applicant.attendanceRate,
      applicant.hasRequiredCourses,
      applicant.disciplinaryRecord
    );

    // Assert
    expect(result.status).toBe(evaluator.Status.MANUAL_REVIEW);
  });

  it('should return REJECTED for an applicant who has not completed required courses', () => {
    // Arrange
    const applicant = {
      age: 21,
      gpa: 9.0,
      attendanceRate: 100.0,
      hasRequiredCourses: false,
      disciplinaryRecord: false,
    };

    // Act
    const result = evaluator.evaluateScholarship(
      applicant.age,
      applicant.gpa,
      applicant.attendanceRate,
      applicant.hasRequiredCourses,
      applicant.disciplinaryRecord
    );

    // Assert
    expect(result.status).toBe(evaluator.Status.REJECTED);
  });

  it('should return REJECTED for an applicant with a disciplinary record', () => {
    // Arrange
    const applicant = {
      age: 21,
      gpa: 9.0,
      attendanceRate: 100.0,
      hasRequiredCourses: true,
      disciplinaryRecord: true,
    };

    // Act
    const result = evaluator.evaluateScholarship(
      applicant.age,
      applicant.gpa,
      applicant.attendanceRate,
      applicant.hasRequiredCourses,
      applicant.disciplinaryRecord
    );

    // Assert
    expect(result.status).toBe(evaluator.Status.REJECTED);
  });
});

describe('Boundary Values', () => {
  describe('Age', () => {
    it('should return MANUAL REVIEW for an Age = 16', () => {
      // Arrange
      const applicant = {
        age: 16,
        gpa: 9.5,
        attendanceRate: 100.0,
        hasRequiredCourses: true,
        disciplinaryRecord: false,
      };

      // Act
      const result = evaluator.evaluateScholarship(
        applicant.age,
        applicant.gpa,
        applicant.attendanceRate,
        applicant.hasRequiredCourses,
        applicant.disciplinaryRecord
      );

      // Assert
      expect(result.status).toBe(evaluator.Status.MANUAL_REVIEW);
    });

    it('should return MANUAL REVIEW for an Age = 17', () => {
      // Arrange
      const applicant = {
        age: 17,
        gpa: 9.5,
        attendanceRate: 100.0,
        hasRequiredCourses: true,
        disciplinaryRecord: false,
      };

      // Act
      const result = evaluator.evaluateScholarship(
        applicant.age,
        applicant.gpa,
        applicant.attendanceRate,
        applicant.hasRequiredCourses,
        applicant.disciplinaryRecord
      );

      // Assert
      expect(result.status).toBe(evaluator.Status.MANUAL_REVIEW);
    });

    it('should return APPROVED for an Age = 18', () => {
      // Arrange
      const applicant = {
        age: 18,
        gpa: 9.5,
        attendanceRate: 100.0,
        hasRequiredCourses: true,
        disciplinaryRecord: false,
      };

      // Act
      const result = evaluator.evaluateScholarship(
        applicant.age,
        applicant.gpa,
        applicant.attendanceRate,
        applicant.hasRequiredCourses,
        applicant.disciplinaryRecord
      );

      // Assert
      expect(result.status).toBe(evaluator.Status.APPROVED);
    });
  });

  describe('GPA', () => {
    it('should throw an error for a GPA below 0', () => {
      // Arrange
      const applicant = {
        age: 21,
        gpa: -0.1,
        attendanceRate: 100.0,
        hasRequiredCourses: true,
        disciplinaryRecord: false,
      };

      // Act
      const evaluate = () =>
        evaluator.evaluateScholarship(
          applicant.age,
          applicant.gpa,
          applicant.attendanceRate,
          applicant.hasRequiredCourses,
          applicant.disciplinaryRecord
        );

      // Assert
      expect(evaluate).toThrow();
    });

    it('should not throw an error for a GPA = 0', () => {
      // Arrange
      const applicant = {
        age: 21,
        gpa: 0,
        attendanceRate: 100.0,
        hasRequiredCourses: true,
        disciplinaryRecord: false,
      };

      // Act
      const evaluate = () =>
        evaluator.evaluateScholarship(
          applicant.age,
          applicant.gpa,
          applicant.attendanceRate,
          applicant.hasRequiredCourses,
          applicant.disciplinaryRecord
        );

      // Assert
      expect(evaluate).not.toThrow();
    });

    it('should not throw an error for a GPA slightly above 0', () => {
      // Arrange
      const applicant = {
        age: 21,
        gpa: 0.1,
        attendanceRate: 100.0,
        hasRequiredCourses: true,
        disciplinaryRecord: false,
      };

      // Act
      const evaluate = () =>
        evaluator.evaluateScholarship(
          applicant.age,
          applicant.gpa,
          applicant.attendanceRate,
          applicant.hasRequiredCourses,
          applicant.disciplinaryRecord
        );

      // Assert
      expect(evaluate).not.toThrow();
    });

    it('should not throw an error for a GPA slightly below 10', () => {
      // Arrange
      const applicant = {
        age: 21,
        gpa: 9.9,
        attendanceRate: 100.0,
        hasRequiredCourses: true,
        disciplinaryRecord: false,
      };

      // Act
      const evaluate = () =>
        evaluator.evaluateScholarship(
          applicant.age,
          applicant.gpa,
          applicant.attendanceRate,
          applicant.hasRequiredCourses,
          applicant.disciplinaryRecord
        );

      // Assert
      expect(evaluate).not.toThrow();
    });

    it('should not throw an error for a GPA = 10', () => {
      // Arrange
      const applicant = {
        age: 21,
        gpa: 10.0,
        attendanceRate: 100.0,
        hasRequiredCourses: true,
        disciplinaryRecord: false,
      };

      // Act
      const evaluate = () =>
        evaluator.evaluateScholarship(
          applicant.age,
          applicant.gpa,
          applicant.attendanceRate,
          applicant.hasRequiredCourses,
          applicant.disciplinaryRecord
        );

      // Assert
      expect(evaluate).not.toThrow();
    });

    it('should throw an error for a GPA above 10', () => {
      // Arrange
      const applicant = {
        age: 21,
        gpa: 10.1,
        attendanceRate: 100.0,
        hasRequiredCourses: true,
        disciplinaryRecord: false,
      };

      // Act
      const evaluate = () =>
        evaluator.evaluateScholarship(
          applicant.age,
          applicant.gpa,
          applicant.attendanceRate,
          applicant.hasRequiredCourses,
          applicant.disciplinaryRecord
        );

      // Assert
      expect(evaluate).toThrow();
    });

    it('should return MANUAL REVIEW for a GPA = 6', () => {
      // Arrange
      const applicant = {
        age: 21,
        gpa: 6.0,
        attendanceRate: 100.0,
        hasRequiredCourses: true,
        disciplinaryRecord: false,
      };

      // Act
      const result = evaluator.evaluateScholarship(
        applicant.age,
        applicant.gpa,
        applicant.attendanceRate,
        applicant.hasRequiredCourses,
        applicant.disciplinaryRecord
      );

      // Assert
      expect(result.status).toBe(evaluator.Status.MANUAL_REVIEW);
    });

    it('should return APPROVED for a GPA = 7', () => {
      // Arrange
      const applicant = {
        age: 21,
        gpa: 7,
        attendanceRate: 100.0,
        hasRequiredCourses: true,
        disciplinaryRecord: false,
      };

      // Act
      const result = evaluator.evaluateScholarship(
        applicant.age,
        applicant.gpa,
        applicant.attendanceRate,
        applicant.hasRequiredCourses,
        applicant.disciplinaryRecord
      );

      // Assert
      expect(result.status).toBe(evaluator.Status.APPROVED);
    });
  });

  describe('Attendance Rate', () => {
    it('should throw an error for an Attendance Rate below 0', () => {
      // Arrange
      const applicant = {
        age: 21,
        gpa: 9.5,
        attendanceRate: -0.1,
        hasRequiredCourses: true,
        disciplinaryRecord: false,
      };

      // Act
      const evaluate = () =>
        evaluator.evaluateScholarship(
          applicant.age,
          applicant.gpa,
          applicant.attendanceRate,
          applicant.hasRequiredCourses,
          applicant.disciplinaryRecord
        );

      // Assert
      expect(evaluate).toThrow();
    });

    it('should not throw an error for an Attendance Rate = 0', () => {
      // Arrange
      const applicant = {
        age: 21,
        gpa: 9.5,
        attendanceRate: 0,
        hasRequiredCourses: true,
        disciplinaryRecord: false,
      };

      // Act
      const evaluate = () =>
        evaluator.evaluateScholarship(
          applicant.age,
          applicant.gpa,
          applicant.attendanceRate,
          applicant.hasRequiredCourses,
          applicant.disciplinaryRecord
        );

      // Assert
      expect(evaluate).not.toThrow();
    });

    it('should not throw an error for an Attendance Rate slightly above 0', () => {
      // Arrange
      const applicant = {
        age: 21,
        gpa: 9.5,
        attendanceRate: 0.1,
        hasRequiredCourses: true,
        disciplinaryRecord: false,
      };

      // Act
      const evaluate = () =>
        evaluator.evaluateScholarship(
          applicant.age,
          applicant.gpa,
          applicant.attendanceRate,
          applicant.hasRequiredCourses,
          applicant.disciplinaryRecord
        );

      // Assert
      expect(evaluate).not.toThrow();
    });

    it('should not throw an error for an Attendance Rate slightly below 100', () => {
      // Arrange
      const applicant = {
        age: 21,
        gpa: 9.5,
        attendanceRate: 99.9,
        hasRequiredCourses: true,
        disciplinaryRecord: false,
      };

      // Act
      const evaluate = () =>
        evaluator.evaluateScholarship(
          applicant.age,
          applicant.gpa,
          applicant.attendanceRate,
          applicant.hasRequiredCourses,
          applicant.disciplinaryRecord
        );

      // Assert
      expect(evaluate).not.toThrow();
    });

    it('should not throw an error for an Attendance Rate = 100', () => {
      // Arrange
      const applicant = {
        age: 21,
        gpa: 9.5,
        attendanceRate: 100.0,
        hasRequiredCourses: true,
        disciplinaryRecord: false,
      };

      // Act
      const evaluate = () =>
        evaluator.evaluateScholarship(
          applicant.age,
          applicant.gpa,
          applicant.attendanceRate,
          applicant.hasRequiredCourses,
          applicant.disciplinaryRecord
        );

      // Assert
      expect(evaluate).not.toThrow();
    });

    it('should throw an error for an Attendance Rate above 100', () => {
      // Arrange
      const applicant = {
        age: 21,
        gpa: 9.5,
        attendanceRate: 100.1,
        hasRequiredCourses: true,
        disciplinaryRecord: false,
      };

      // Act
      const evaluate = () =>
        evaluator.evaluateScholarship(
          applicant.age,
          applicant.gpa,
          applicant.attendanceRate,
          applicant.hasRequiredCourses,
          applicant.disciplinaryRecord
        );

      // Assert
      expect(evaluate).toThrow();
    });

    it('should return MANUAL REVIEW for an Attendance Rate = 75', () => {
      // Arrange
      const applicant = {
        age: 21,
        gpa: 9.5,
        attendanceRate: 75.0,
        hasRequiredCourses: true,
        disciplinaryRecord: false,
      };

      // Act
      const result = evaluator.evaluateScholarship(
        applicant.age,
        applicant.gpa,
        applicant.attendanceRate,
        applicant.hasRequiredCourses,
        applicant.disciplinaryRecord
      );

      // Assert
      expect(result.status).toBe(evaluator.Status.MANUAL_REVIEW);
    });

    it('should return APPROVED for an Attendance Rate = 80', () => {
      // Arrange
      const applicant = {
        age: 21,
        gpa: 9.5,
        attendanceRate: 80.0,
        hasRequiredCourses: true,
        disciplinaryRecord: false,
      };

      // Act
      const result = evaluator.evaluateScholarship(
        applicant.age,
        applicant.gpa,
        applicant.attendanceRate,
        applicant.hasRequiredCourses,
        applicant.disciplinaryRecord
      );

      // Assert
      expect(result.status).toBe(evaluator.Status.APPROVED);
    });
  });
});

describe('Relevant Decisions', () => {
  it('should return REJECT when more than one criterion are not met', () => {
    // Arrange
    const applicant = {
      age: 14,
      gpa: 3.0,
      attendanceRate: 78.0,
      hasRequiredCourses: true,
      disciplinaryRecord: false,
    };

    // Act
    const result = evaluator.evaluateScholarship(
      applicant.age,
      applicant.gpa,
      applicant.attendanceRate,
      applicant.hasRequiredCourses,
      applicant.disciplinaryRecord
    );

    // Assert
    expect(result.status).toBe(evaluator.Status.REJECTED);
  });

  it('should return MANUAL REVIEW when more than one criterion are met', () => {
    // Arrange
    const applicant = {
      age: 17,
      gpa: 8.0,
      attendanceRate: 78.0,
      hasRequiredCourses: true,
      disciplinaryRecord: false,
    };

    // Act
    const result = evaluator.evaluateScholarship(
      applicant.age,
      applicant.gpa,
      applicant.attendanceRate,
      applicant.hasRequiredCourses,
      applicant.disciplinaryRecord
    );

    // Assert
    expect(result.status).toBe(evaluator.Status.MANUAL_REVIEW);
  });
});

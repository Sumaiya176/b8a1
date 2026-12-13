const multiplyValue = (value: number, multiplier?: number) : number =>{
    if (multiplier || multiplier === 0) {
        return value * multiplier
    }

    return value * 2
}


const processInput = (value : string | number | boolean) : number | string => {
    if (typeof value === "string") {
      const trimmedValue = value.trim().toLowerCase();
       return `"${trimmedValue}"`
    } else if (typeof value === "number") {
        return value * 10
    } else {
        if (value === true){
            return '"Active"'
        } else {
            return '"Inactive"'
        }
    }
}

const formatCoordinate = (value : readonly[number, number, string] ) : string => {
  const returned   = ` "Location: ${value[2]} (${value[0]}, ${value[1]})" `
    return returned 
}

const concatenateArrays = <T>(...arrays : T[][] ) : T[] => {
  const allArrays : T[] = [];
  arrays.map((arr : T[]) => {
    allArrays.push(...arr)
  })
    return allArrays 
}

interface Course {
  title : string
  students : number
  isPublished : boolean
}

const getPopularCourses = (courses : Course[], minStudents : number ) : Course[] => {
   const restCourses = courses.filter((course : Course) => course.isPublished === true && course.students >= minStudents)
  return restCourses
}

interface Users {
  id: number
  name: string
  role: string
}

const pluckValues = <T, K extends keyof T>(items: T[], key : K ) : T[K][] => {
  const resultArray : T[K][] = []
   const restCourses = items.map((item : T) => {
     resultArray.push(item[key])
   })
  return resultArray
}

class Employee {
  protected name : string
  private _baseSalary : number

  constructor(name : string, baseSalary : number) {
    this.name = name
    this._baseSalary = baseSalary
  }

  getDetails() {
    return `Employee: ${this.name}, Base Salary: ${this._baseSalary}`
  }
}


class Manager extends Employee {
  private _department : string

  constructor(name: string, baseSalary: number, department: string) {
    super (name, baseSalary)
    this._department = department
  }

  getRoleInfo() {
    return `Manager of ${this._department}: ${this.name}`
  }
}

 const validateAgeAsync = async (age : number) : Promise<string> => {
  if (age < 18) {
    throw new Error("Access Denied: Must be 18 or older");
  }

  return new Promise<string>((resolve) => {
    setTimeout(() => {
      resolve("Access Granted");
    }, 1000);
  });
}
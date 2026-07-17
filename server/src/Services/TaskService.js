const tasks = [];

export function createTask(title) {
    const task = {
        id: tasks.length + 1,
        title,
        completed: false,
        createdAt: new Date()
    };

    tasks.push(task);

    return task;
}

export function getTasks() {
    return tasks;
}
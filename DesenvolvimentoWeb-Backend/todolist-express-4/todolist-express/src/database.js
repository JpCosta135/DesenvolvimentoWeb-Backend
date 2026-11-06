import prisma from "./lib/prisma.js";

class Database {

    insert({ name, done}) {
        return prisma.task.create({ data: { name, done }})
    }

    update(id, { name, done } ) {
        return prisma.task.update({ where: { id }, data: { name, done}})
    }

    delete(id) {
        return prisma.task.delete({ where: { id } })
    }

    getById(id) {
        return prisma.task.findUnique({ where: { id }})
    }

    getAll() {
        return prisma.task.findMany();
    }

}

export default Database;
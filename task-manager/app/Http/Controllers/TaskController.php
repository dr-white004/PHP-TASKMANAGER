<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Http\Requests\StoreTaskRequest;

class TaskController extends Controller
{
    // GET /api/tasks
    public function index()
    {
        $tasks = Task::all();
        return response()->json($tasks);
    }

    // POST /api/tasks
    public function store(StoreTaskRequest $request)
    {
        $task = Task::create($request->validated());
        return response()->json($task, 201);
    }

    // GET /api/tasks/{id}
    public function show(Task $task)
    {
        return response()->json($task);
    }

    // PUT /api/tasks/{id}
    public function update(StoreTaskRequest $request, Task $task)
    {
        $task->update($request->validated());
        return response()->json($task);
    }

    // DELETE /api/tasks/{id}
    public function destroy(Task $task)
    {
        $task->delete();
        return response()->json(null, 204);
    }
}
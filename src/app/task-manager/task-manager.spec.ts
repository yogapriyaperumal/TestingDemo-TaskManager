
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskManager } from './task-manager';

describe('TaskManager', () => {

  let component: TaskManager;
  let fixture: ComponentFixture<TaskManager>;

  // Runs before every test case
  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [TaskManager]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskManager);

    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  // Test 1: Component creation
  it('should create the component', () => {

    expect(component).toBeTruthy();

  });

  // Test 2: Initial task list
  it('should initialize with an empty task list', () => {

    expect(component.tasks.length).toBe(0);

  });

  // Test 3: Add task
  it('should add a new task', () => {

    component.addTask('Learn Angular Testing');

    expect(component.tasks.length).toBe(1);
    expect(component.tasks[0].name).toBe('Learn Angular Testing');

  });

  // Test 4: Complete task
  it('should mark a task as completed', () => {

    component.addTask('Learn Jasmine');

    const taskId = component.tasks[0].id;

    component.completeTask(taskId);

    expect(component.tasks[0].completed).toBe(true);

  });

  // Test 5: Delete task
  it('should delete a task', () => {

    component.addTask('Practise Unit Testing');

    const taskId = component.tasks[0].id;

    component.deleteTask(taskId);

    expect(component.tasks.length).toBe(0);

  });

});

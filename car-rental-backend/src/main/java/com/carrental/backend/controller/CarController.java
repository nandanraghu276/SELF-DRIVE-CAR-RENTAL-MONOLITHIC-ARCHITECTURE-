
package com.carrental.backend.controller;

import com.carrental.backend.entity.Car;
import com.carrental.backend.service.CarService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/cars")
public class CarController {

    private final CarService carService;

    public CarController(CarService carService) {
        this.carService = carService;
    }

    // Get all cars
    @GetMapping
    public List<Car> getAllCars() {
        return carService.getAllCars();
    }

    // Get car by ID
    @GetMapping("/{id}")
    public Car getCarById(@PathVariable Long id) {
        return carService.getCarById(id);
    }

    // Add a new car
    @PostMapping
    public Car addCar(@RequestBody Car car) {
        return carService.addCar(car);
    }

    // Update car
    @PutMapping("/{id}")
    public Car updateCar(
            @PathVariable Long id,
            @RequestBody Car updatedCar) {
        return carService.updateCar(id, updatedCar);
    }

    // Delete car
    @DeleteMapping("/{id}")
    public String deleteCar(@PathVariable Long id) {
        boolean deleted = carService.deleteCar(id);

        if (!deleted) {
            return "Car not found with ID: " + id;
        }

        return "Car deleted successfully with ID: " + id;
    }
}

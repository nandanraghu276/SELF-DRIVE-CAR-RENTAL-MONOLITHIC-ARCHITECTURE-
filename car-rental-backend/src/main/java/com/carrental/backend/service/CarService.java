
package com.carrental.backend.service;

import com.carrental.backend.entity.Car;
import com.carrental.backend.repository.CarRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CarService {

    private final CarRepository carRepository;

    public CarService(CarRepository carRepository) {
        this.carRepository = carRepository;
    }

    public List<Car> getAllCars() {
        return carRepository.findAll();
    }

    public Car getCarById(Long id) {
        return carRepository.findById(id).orElse(null);
    }

    public Car addCar(Car car) {
        return carRepository.save(car);
    }

    public Car updateCar(Long id, Car updatedCar) {
        return carRepository.findById(id)
                .map(car -> {
                    car.setBrand(updatedCar.getBrand());
                    car.setModel(updatedCar.getModel());
                    car.setFuelType(updatedCar.getFuelType());
                    car.setPricePerDay(updatedCar.getPricePerDay());
                    car.setAvailable(updatedCar.isAvailable());
                    car.setImageUrl(updatedCar.getImageUrl());
                    return carRepository.save(car);
                })
                .orElse(null);
    }

    public boolean deleteCar(Long id) {
        if (!carRepository.existsById(id)) {
            return false;
        }

        carRepository.deleteById(id);
        return true;
    }
}
